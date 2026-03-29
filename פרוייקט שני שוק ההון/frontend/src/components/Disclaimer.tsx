import React from 'react';
import { ShieldAlert } from 'lucide-react';

const Disclaimer: React.FC = () => {
  return (
    <div className="bg-slate-900/50 border border-amber-500/20 rounded-xl p-4 flex items-start gap-4">
      <div className="bg-amber-500/10 p-2 rounded-lg flex-shrink-0 mt-1">
        <ShieldAlert className="text-amber-500" size={24} />
      </div>
      <div>
        <h3 className="text-amber-400 font-semibold mb-1" dir="rtl">גילוי נאות / הבהרה משפטית</h3>
        <p className="text-slate-400 text-sm leading-relaxed" dir="rtl">
          המידע והתכנים המופיעים באתר "FinPulse Israel", לרבות הסיכומים והפודקאסטים הנוצרים באמצעות בינה מלאכותית, נועדו למטרות מידע כללי בלבד. 
          <strong className="text-slate-200"> המידע אינו מהווה ייעוץ השקעות</strong>, שיווק השקעות, ייעוץ מס, או המלצה לביצוע פעולה כלשהי בניירות ערך או בנכסים פיננסיים.
          כל המידע מבוסס על מקורות צד שלישי (כדוגמת מאיה, ביזפורטל, גלובס) והשימוש בו הוא על אחריות המשתמש בלבד.
        </p>
      </div>
    </div>
  );
};

export default Disclaimer;
