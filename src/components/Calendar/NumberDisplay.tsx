import { NumberSystem } from '../../types';
import { convertNumber } from '../../utils/numberSystems';

interface NumberDisplayProps {
  value: number;
  system: NumberSystem;
  className?: string;
  as?: 'span' | 'div' | 'p';
}

export function NumberDisplay({
  value,
  system,
  className = '',
  as: Component = 'span',
}: NumberDisplayProps) {
  const displayValue = convertNumber(value, system);

  return <Component className={className}>{displayValue}</Component>;
}
