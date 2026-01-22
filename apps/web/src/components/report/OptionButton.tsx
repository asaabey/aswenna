interface OptionButtonProps {
  icon: string;
  label: string;
  sublabel?: string;
  selected?: boolean;
  color?: 'default' | 'green' | 'yellow' | 'red';
  onClick: () => void;
}

export function OptionButton({
  icon,
  label,
  sublabel,
  selected,
  color = 'default',
  onClick,
}: OptionButtonProps) {
  const colorClasses = {
    default: selected
      ? 'border-primary bg-primary/5'
      : 'border-gray-200 bg-white hover:border-gray-300',
    green: selected
      ? 'border-condition-good bg-condition-good/10'
      : 'border-gray-200 bg-condition-good/5 hover:bg-condition-good/10',
    yellow: selected
      ? 'border-condition-average bg-condition-average/10'
      : 'border-gray-200 bg-condition-average/5 hover:bg-condition-average/10',
    red: selected
      ? 'border-condition-poor bg-condition-poor/10'
      : 'border-gray-200 bg-condition-poor/5 hover:bg-condition-poor/10',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full p-4 rounded-2xl border-2 transition-all touch-target-xl flex items-center gap-4 ${colorClasses[color]}`}
    >
      <span className="text-3xl">{icon}</span>
      <div className="text-left flex-1">
        <div className="font-medium text-gray-900">{label}</div>
        {sublabel && <div className="text-sm text-gray-500">{sublabel}</div>}
      </div>
      {selected && (
        <span className="text-primary text-xl">✓</span>
      )}
    </button>
  );
}
