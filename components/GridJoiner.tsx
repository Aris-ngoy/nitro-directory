import { tw } from '~/lib/utils';

type Props = {
  className?: string;
};

export default function GridJoiner({ className }: Props) {
  return (
    <div className={tw('bg-paper absolute z-10 flex size-3 items-center justify-center', className)}>
      <div className="bg-pencil size-1" />
    </div>
  );
}
