
import React, { useState, useEffect, useCallback } from 'react';
import { 
  EDUCATION_OFFICES, 
  SearchParams, 
  SchoolInfo, 
  MealInfo 
} from './types';
import { fetchSchoolInfo, fetchMealInfo } from './services/neisService';
import MealCard from './components/MealCard';

const App: React.FC = () => {
  // Get today and a date 7 days from now as default
  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [params, setParams] = useState<SearchParams>({
    officeCode: '', // Start with empty selection
    schoolName: '', // Start with blank school name
    startDate: today,
    endDate: nextWeek
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<SchoolInfo | null>(null);
  const [meals, setMeals] = useState<MealInfo[]>([]);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!params.officeCode) {
      setError('교육청을 먼저 선택해주세요.');
      return;
    }

    if (!params.schoolName.trim()) {
      setError('학교명을 입력해주세요.');
      return;
    }

    setLoading(true);
    setError(null);
    setMeals([]);

    try {
      // 1. Get School Code
      const schoolList = await fetchSchoolInfo(params.officeCode, params.schoolName);
      
      if (schoolList.length === 0) {
        throw new Error('해당 교육청 산하에서 학교를 찾을 수 없습니다.');
      }

      // If multiple schools found, we take the first one
      const targetSchool = schoolList[0];
      setSelectedSchool(targetSchool);

      // 2. Get Meals
      const mealList = await fetchMealInfo(
        targetSchool.ATPT_OFCDC_SC_CODE,
        targetSchool.SD_SCHUL_CODE,
        params.startDate,
        params.endDate
      );

      setMeals(mealList);
      if (mealList.length === 0) {
        setError('해당 기간에 조회된 급식 정보가 없습니다.');
      }
    } catch (err: any) {
      setError(err.message || '정보를 조회하는 중 오류가 발생했습니다.');
      setSelectedSchool(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Purple Header Section */}
      <div className="bg-[#6366f1] text-white pt-12 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/20 p-2 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.247 18.477 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold">학교 급식 정보 조회</h1>
          </div>
          <p className="text-white/80 text-lg">전국의 학교 식단을 날짜별로 간편하게 확인해보세요.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            {/* Education Office */}
            <div className="md:col-span-3">
              <label className="block text-sm font-semibold text-slate-700 mb-2">교육청 선택</label>
              <select 
                value={params.officeCode}
                onChange={(e) => setParams({...params, officeCode: e.target.value})}
                className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              >
                <option value="" disabled>교육청을 선택하세요</option>
                {EDUCATION_OFFICES.map(office => (
                  <option key={office.code} value={office.code}>{office.name}</option>
                ))}
              </select>
            </div>

            {/* School Name */}
            <div className="md:col-span-3">
              <label className="block text-sm font-semibold text-slate-700 mb-2">학교명 입력</label>
              <input 
                type="text"
                placeholder="예: 오금중학교"
                value={params.schoolName}
                onChange={(e) => setParams({...params, schoolName: e.target.value})}
                className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            {/* Date Range */}
            <div className="md:col-span-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">조회 기간</label>
              <div className="flex items-center gap-2">
                <input 
                  type="date"
                  value={params.startDate}
                  onChange={(e) => setParams({...params, startDate: e.target.value})}
                  className="w-full h-12 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                />
                <span className="text-slate-400">~</span>
                <input 
                  type="date"
                  value={params.endDate}
                  onChange={(e) => setParams({...params, endDate: e.target.value})}
                  className="w-full h-12 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="md:col-span-2">
              <button 
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-100"
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    급식 조회하기
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Selected School Info Bar */}
        {selectedSchool && (
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl px-4 py-3 mb-8 flex items-center gap-2 text-indigo-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">현재 선택된 학교:</span>
            <span className="underline decoration-indigo-200 underline-offset-4">{selectedSchool.SCHUL_NM}</span>
            <span className="text-xs text-indigo-400 ml-auto hidden sm:inline">{selectedSchool.ORG_RDNMA}</span>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 mb-8 flex items-center gap-3">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Results Grid */}
        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {meals.map((meal, index) => (
              <MealCard key={`${meal.MLSV_YMD}-${index}`} meal={meal} />
            ))}
          </div>
        )}

        {/* Placeholder for no search */}
        {!loading && !error && meals.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">조회된 급식 정보가 없습니다.</h3>
            <p className="text-slate-500">교육청을 선택하고 학교명을 입력하여 급식 조회를 시작해보세요.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
