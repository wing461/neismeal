
import React from 'react';
import { MealInfo } from '../types';

interface MealCardProps {
  meal: MealInfo;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  // Format date: YYYYMMDD -> YYYY년 MM월 DD일
  const year = meal.MLSV_YMD.substring(0, 4);
  const month = meal.MLSV_YMD.substring(4, 6);
  const day = meal.MLSV_YMD.substring(6, 8);
  const formattedDate = `${year}년 ${month}월 ${day}일`;

  // Parse menu items: Remove allergy numbers (e.g., (1.2.5)) and split by <br/>
  const menuItems = meal.DDISH_NM
    .split('<br/>')
    .map(item => item.replace(/\([0-9.]+\)/g, '').trim())
    .filter(item => item.length > 0);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col h-full transition-all hover:shadow-md">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-slate-800">{formattedDate}</h3>
        <span className="bg-emerald-50 text-emerald-600 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-100">
          {meal.CAL_INFO}
        </span>
      </div>
      
      <div className="mb-4">
        <span className="bg-indigo-50 text-indigo-600 text-xs font-bold px-2 py-0.5 rounded uppercase">
          {meal.MMEAL_SC_NM}
        </span>
      </div>

      <div className="flex-grow">
        <p className="text-slate-400 text-sm font-semibold mb-3">오늘의 메뉴</p>
        <ul className="space-y-1.5">
          {menuItems.map((item, idx) => (
            <li key={idx} className="text-slate-700 font-medium">
              {item}
            </li>
          ))}
        </ul>
      </div>
      
      {meal.ORPLC_INFO && (
        <div className="mt-6 pt-4 border-t border-slate-50">
          <p className="text-[10px] text-slate-400 leading-tight">
            {meal.ORPLC_INFO.split('<br/>').join(', ')}
          </p>
        </div>
      )}
    </div>
  );
};

export default MealCard;
