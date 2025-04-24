import wbgapi as wb
from fastapi import APIRouter, HTTPException
from typing import List, Dict
import pandas as pd

router = APIRouter(prefix="/macro_indicators")


@router.get("/wb/indicators")
async def get_wb_indicators() -> Dict:
    try:
        # Common World Bank indicators
        indicators = {
            'GDP_GROWTH': 'NY.GDP.MKTP.KD.ZG',  # GDP growth (annual %)
            'INFLATION': 'FP.CPI.TOTL.ZG',       # Inflation, consumer prices (annual %)
            'UNEMPLOYMENT': 'SL.UEM.TOTL.ZS',    # Unemployment, total (% of labor force)
            'EXPORTS': 'NE.EXP.GNFS.ZS',        # Exports of goods and services (% of GDP)
            'FDI': 'BX.KLT.DINV.WD.GD.ZS'      # Foreign direct investment (% of GDP)
        }
        
        return {
            "status": "success",
            "indicators": indicators,
            "description": wb.series.info(list(indicators.values()))
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/wb/data/{indicator}/{country_code}")
async def get_wb_data(indicator: str, country_code: str) -> Dict:
    try:
        # Get last 5 years of data
        data = wb.data.DataFrame(
            indicator,
            economy=country_code,
            time=range(2020, 2025),
            columns='series'
        )
        
        # Print debug information
        print(f"Original columns: {data.index.names}")
        
        # Clean and format the data
        df = data.reset_index()
        
        column_mapping = {
            'economy': 'country',
            'time': 'year',
            indicator: 'value'
        }
        df = df.rename(columns=column_mapping)
        
        df['value'] = pd.to_numeric(df['value'], errors='coerce')
        df = df.dropna()
        
        # Convert metadata to serializable format
        metadata = wb.series.get(indicator)
        metadata_dict = {
            'name': metadata.get('name', ''),
            'description': metadata.get('description', ''),
            'source': metadata.get('source', {}).get('value', ''),
            'unit': metadata.get('unit', '')
        }

        return {
            "status": "success",
            "country": country_code,
            "indicator": indicator,
            "data": df.to_dict(orient='records'),
            "metadata": metadata_dict
        }
        
    except Exception as e:
        print(f"Error in get_wb_data: {str(e)}")  # Debug output
        raise HTTPException(
            status_code=500, 
            detail=f"Failed to fetch World Bank data: {str(e)}"
        )

@router.get("/wb/comparison/{indicator}")
async def compare_countries(indicator: str, countries: List[str]) -> Dict:
    try:
        # Get data for multiple countries
        data = wb.data.DataFrame(
            indicator,
            economy=countries,
            time=range(2020, 2025),
            columns='series'
        )
        
        # Format the data for comparison
        df = data.reset_index()
        df.columns = ['country', 'year', 'value']
        
        return {
            "status": "success",
            "indicator": indicator,
            "countries": countries,
            "data": df.to_dict(orient='records'),
            "metadata": wb.series.info(indicator)
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))