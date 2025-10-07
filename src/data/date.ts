import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
dayjs.extend(advancedFormat);
export const getDates = (start = dayjs(), length = 4) => {
  const dates = new Array(length).fill(0).map((_, index) => {
    const day = start.add(index, "day");
    return {
      day,
      label: day.format("ddd, Do MMM"),
      outfit: index === 1,
    };
  });
  return dates;
};
