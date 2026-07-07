import { GetRemainingDays } from "@/ulti/FormatDate";

type DeadlineBadgeProps = {
  deadline: Date | string;
};

export default function DeadlineBadge({ deadline }: DeadlineBadgeProps) {
  const days = GetRemainingDays(deadline);
	
  if (days < 0) {
    return (
      <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
        Quá hạn {Math.abs(days)} ngày
      </span>
    );
  }

  if (days === 0) {
    return (
      <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-700">
        Hết hạn hôm nay
      </span>
    );
  }

  if (days <= 3) {
    return (
      <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-700">
        Còn {days} ngày
      </span>
    );
  }

  if (days <= 7) {
    return (
      <span className="rounded-full bg-lime-100 px-2 py-1 text-xs font-medium text-lime-700">
        Còn {days} ngày
      </span>
    );
  }

  return (
    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
      Còn {days} ngày
    </span>
  );
}
