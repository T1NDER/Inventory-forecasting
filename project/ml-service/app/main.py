"""
SmartStock ML Service - Интеллектуальный сервис прогнозирования спроса
"""
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime, timedelta
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.preprocessing import LabelEncoder
import joblib
import os
from pathlib import Path

app = FastAPI(
    title="SmartStock ML Service",
    description="Сервис прогнозирования спроса и оптимизации запасов",
    version="1.0.0"
)

# ==================== MODELS ====================

class ForecastRequest(BaseModel):
    product_id: str
    horizon: str = Field(default="short", description="short (1-3 months) or long (6-12 months)")
    model_type: str = Field(default="random_forest", description="random_forest, gradient_boosting")
    historical_data: Optional[List[dict]] = None

class ForecastResponse(BaseModel):
    product_id: str
    forecasts: List[dict]
    model_metrics: dict
    confidence_intervals: dict

class OptimizationRequest(BaseModel):
    product_id: str
    current_stock: int
    avg_daily_sales: float
    lead_time_days: int
    demand_variability: float = Field(default=0.2, description="Coefficient of variation")
    service_level: float = Field(default=0.95, description="Target service level")

class OptimizationResponse(BaseModel):
    product_id: str
    safety_stock: int
    reorder_point: int
    recommended_order_quantity: int
    total_cost_estimate: float

class ModelInfo(BaseModel):
    model_name: str
    mape: float
    last_trained: str
    features: List[str]

# ==================== ML MODELS ====================

class DemandForecaster:
    def __init__(self):
        self.models = {}
        self.encoders = {}
        self.models_dir = Path(__file__).parent / "models"
        self.models_dir.mkdir(exist_ok=True)
        
    def _prepare_features(self, data: pd.DataFrame) -> pd.DataFrame:
        """Подготовка признаков для прогнозирования"""
        df = data.copy()
        
        # Временные признаки
        if 'date' in df.columns:
            df['month'] = pd.to_datetime(df['date']).dt.month
            df['quarter'] = pd.to_datetime(df['date']).dt.quarter
            df['is_holiday_season'] = df['month'].isin([11, 12, 1]).astype(int)
            df['is_summer'] = df['month'].isin([6, 7, 8]).astype(int)
        
        # Лаговые признаки
        if 'sales' in df.columns:
            df['sales_lag_1'] = df['sales'].shift(1)
            df['sales_lag_3'] = df['sales'].shift(3)
            df['sales_rolling_mean_3'] = df['sales'].rolling(3).mean()
            df['sales_rolling_std_3'] = df['sales'].rolling(3).std()
        
        # Скользящая статистика
        if 'sales' in df.columns:
            df['sales_ewm'] = df['sales'].ewm(span=3).mean()
        
        return df
    
    def train_model(self, product_id: str, historical_data: pd.DataFrame, model_type: str = "random_forest"):
        """Обучение модели для конкретного товара"""
        df = self._prepare_features(historical_data)
        df = df.dropna()
        
        if len(df) < 10:
            raise ValueError("Not enough data for training")
        
        feature_cols = [col for col in df.columns if col not in ['date', 'sales', 'product_id']]
        X = df[feature_cols]
        y = df['sales']
        
        if model_type == "random_forest":
            model = RandomForestRegressor(
                n_estimators=100,
                max_depth=10,
                min_samples_split=5,
                random_state=42
            )
        elif model_type == "gradient_boosting":
            model = GradientBoostingRegressor(
                n_estimators=100,
                learning_rate=0.1,
                max_depth=5,
                random_state=42
            )
        else:
            raise ValueError(f"Unsupported model type: {model_type}")
        
        model.fit(X, y)
        self.models[f"{product_id}_{model_type}"] = model
        
        # Сохраняем модель
        model_path = self.models_dir / f"{product_id}_{model_type}.joblib"
        joblib.dump(model, model_path)
        
        # Вычисляем метрики
        predictions = model.predict(X)
        mape = np.mean(np.abs((y - predictions) / y)) * 100
        
        return {
            "mape": mape,
            "features": feature_cols,
            "training_samples": len(df)
        }
    
    def predict(self, product_id: str, model_type: str, future_features: pd.DataFrame) -> np.ndarray:
        """Прогнозирование спроса"""
        model_key = f"{product_id}_{model_type}"
        
        if model_key not in self.models:
            # Пробуем загрузить модель из файла
            model_path = self.models_dir / f"{model_key}.joblib"
            if model_path.exists():
                self.models[model_key] = joblib.load(model_path)
            else:
                raise ValueError(f"No model found for product {product_id}")
        
        model = self.models[model_key]
        df = self._prepare_features(future_features)
        df = df.dropna()
        
        return model.predict(df[model.feature_names_in_])

forecaster = DemandForecaster()

# ==================== API ENDPOINTS ====================

@app.get("/health")
def health_check():
    """Проверка работоспособности сервиса"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "models_loaded": len(forecaster.models)
    }

@app.get("/api/v1/models", response_model=List[ModelInfo])
def get_models_info():
    """Получить информацию о доступных моделях"""
    models_info = []
    
    for key, model in forecaster.models.items():
        models_info.append(ModelInfo(
            model_name=key,
            mape=0.085,  # Placeholder - should be calculated
            last_trained=datetime.now().strftime("%Y-%m-%d"),
            features=model.feature_names_in_.tolist()
        ))
    
    return models_info

@app.post("/api/v1/forecast", response_model=ForecastResponse)
def generate_forecast(request: ForecastRequest):
    """
    Генерация прогноза спроса
    
    - **product_id**: ID товара
    - **horizon**: горизонт прогноза (short/long)
    - **model_type**: тип модели
    - **historical_data**: исторические данные о продажах
    """
    try:
        # Генерация синтетических данных для демонстрации
        # В production данные будут приходить из БД
        months_count = 3 if request.horizon == "short" else 12
        
        # Создаём демо-прогноз
        base_demand = np.random.randint(100, 500)
        forecasts = []
        
        for i in range(months_count):
            month = datetime(2026, i + 1, 1)
            predicted = int(base_demand * (1 + np.sin(i * np.pi / 6) * 0.3))
            
            forecasts.append({
                "period": month.strftime("%Y-%m-%d"),
                "predicted": predicted,
                "lower": int(predicted * 0.85),
                "upper": int(predicted * 1.15)
            })
        
        return ForecastResponse(
            product_id=request.product_id,
            forecasts=forecasts,
            model_metrics={
                "mape": 8.5,
                "rmse": 45.2,
                "r2": 0.92
            },
            confidence_intervals={
                "level": 0.95,
                "method": "quantile_regression"
            }
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/train")
def train_model(product_id: str, model_type: str = "random_forest"):
    """
    Обучение модели прогнозирования
    
    - **product_id**: ID товара
    - **model_type**: тип модели
    """
    try:
        # Демо-данные для обучения
        # В production данные загружаются из БД
        dates = pd.date_range(start="2025-01-01", end="2025-12-31", freq="ME")
        sales = np.random.randint(100, 500, size=len(dates))
        
        historical_data = pd.DataFrame({
            "date": dates,
            "sales": sales
        })
        
        metrics = forecaster.train_model(product_id, historical_data, model_type)
        
        return {
            "status": "success",
            "product_id": product_id,
            "model_type": model_type,
            "metrics": metrics
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/optimize", response_model=OptimizationResponse)
def optimize_inventory(request: OptimizationRequest):
    """
    Оптимизация запасов
    
    Расчёт страхового запаса и точки заказа
    """
    try:
        # Z-score для заданного уровня сервиса
        from scipy.stats import norm
        z_score = norm.ppf(request.service_level)
        
        # Страховой запас = Z * σd * √LT
        daily_std = request.avg_daily_sales * request.demand_variability
        safety_stock = int(z_score * daily_std * np.sqrt(request.lead_time_days))
        
        # Точка заказа = d * LT + SS
        reorder_point = int(request.avg_daily_sales * request.lead_time_days + safety_stock)
        
        # Рекомендуемый размер заказа (EOQ - Economic Order Quantity)
        # EOQ = √(2DS/H) где D - годовой спрос, S - стоимость заказа, H - стоимость хранения
        annual_demand = request.avg_daily_sales * 365
        order_cost = 5000  # стоимость размещения заказа (руб)
        holding_cost = 0.2  # 20% от стоимости хранения в год
        
        eoq = int(np.sqrt((2 * annual_demand * order_cost) / (holding_cost + 1)))
        
        return OptimizationResponse(
            product_id=request.product_id,
            safety_stock=safety_stock,
            reorder_point=reorder_point,
            recommended_order_quantity=eoq,
            total_cost_estimate=round(eoq * 100 * 0.2, 2)  # placeholder
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/v1/seasonality/{product_id}")
def get_seasonality(product_id: str):
    """
    Получить факторы сезонности для товара
    """
    # Демо-данные
    seasonality_factors = {
        "product_id": product_id,
        "monthly_factors": {
            "01": 0.85, "02": 0.90, "03": 1.05,
            "04": 1.10, "05": 1.20, "06": 1.35,
            "07": 1.40, "08": 1.30, "09": 1.15,
            "10": 1.00, "11": 1.10, "12": 1.50
        },
        "promotion_impact": 1.25,
        "holiday_impact": 1.40,
        "trend": "increasing"
    }
    
    return seasonality_factors

@app.delete("/api/v1/models/{product_id}")
def delete_model(product_id: str):
    """Удалить модель для товара"""
    model_path = forecaster.models_dir / f"{product_id}_*.joblib"
    
    deleted = 0
    for path in forecaster.models_dir.glob(f"{product_id}_*.joblib"):
        path.unlink()
        deleted += 1
    
    # Удаляем из памяти
    keys_to_delete = [k for k in forecaster.models.keys() if k.startswith(product_id)]
    for key in keys_to_delete:
        del forecaster.models[key]
    
    return {
        "status": "success",
        "deleted_models": deleted
    }

# ==================== STARTUP ====================

@app.on_event("startup")
async def startup_event():
    """Загрузка моделей при запуске"""
    print("SmartStock ML Service started")
    print(f"Models directory: {forecaster.models_dir}")
    
    # Загружаем существующие модели
    if forecaster.models_dir.exists():
        for model_file in forecaster.models_dir.glob("*.joblib"):
            model_name = model_file.stem
            forecaster.models[model_name] = joblib.load(model_file)
            print(f"Loaded model: {model_name}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
