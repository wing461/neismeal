
import { SchoolInfo, MealInfo } from '../types';

const API_KEY = import.meta.env.VITE_NEIS_API_KEY || '';
const BASE_URL = 'https://open.neis.go.kr/hub';

export async function fetchSchoolInfo(officeCode: string, schoolName: string): Promise<SchoolInfo[]> {
  const url = `${BASE_URL}/schoolInfo?KEY=${API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SCHUL_NM=${encodeURIComponent(schoolName)}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.schoolInfo) {
      return data.schoolInfo[1].row;
    }
    
    if (data.RESULT && data.RESULT.CODE !== 'INFO-000') {
        throw new Error(data.RESULT.MESSAGE || '학교를 찾을 수 없습니다.');
    }
    
    return [];
  } catch (error) {
    console.error('Error fetching school info:', error);
    throw error;
  }
}

export async function fetchMealInfo(
  officeCode: string, 
  schoolCode: string, 
  startDate: string, 
  endDate: string
): Promise<MealInfo[]> {
  // Convert YYYY-MM-DD to YYYYMMDD
  const fromYmd = startDate.replace(/-/g, '');
  const toYmd = endDate.replace(/-/g, '');
  
  const url = `${BASE_URL}/mealServiceDietInfo?KEY=${API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_FROM_YMD=${fromYmd}&MLSV_TO_YMD=${toYmd}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.mealServiceDietInfo) {
      return data.mealServiceDietInfo[1].row;
    }

    if (data.RESULT && data.RESULT.CODE === 'INFO-200') {
        return []; // No data found
    }
    
    if (data.RESULT && data.RESULT.CODE !== 'INFO-000') {
        throw new Error(data.RESULT.MESSAGE || '급식 정보를 가져오는데 실패했습니다.');
    }
    
    return [];
  } catch (error) {
    console.error('Error fetching meal info:', error);
    throw error;
  }
}
