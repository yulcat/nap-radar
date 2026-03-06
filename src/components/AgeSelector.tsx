import { AGE_OPTIONS } from '../data/wakeWindows';

interface Props {
  ageWeeks: number;
  onChange: (weeks: number) => void;
}

export default function AgeSelector({ ageWeeks, onChange }: Props) {
  return (
    <div className="flex gap-1.5 flex-wrap justify-center">
      {AGE_OPTIONS.map(opt => (
        <button
          key={opt.weeks}
          onClick={() => onChange(opt.weeks)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            ageWeeks === opt.weeks
              ? 'bg-indigo-600 text-white ring-2 ring-indigo-400 ring-offset-1 ring-offset-transparent'
              : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
