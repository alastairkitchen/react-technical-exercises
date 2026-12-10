import "../App.css";
import classes from "../features/cover-options/cover-options.module.css";

import {
  CoverList,
  type CoverOption,
} from "../features/cover-options/CoverList";

const options: CoverOption[] = [
  {
    id: "breakdown",
    label: "Breakdown Cover",
    children: [
      { id: "roadside", label: "Roadside", price: 25 },
      { id: "recovery", label: "National Recovery", price: 40 },
      { id: "at-home", label: "At Home", price: 30 },
    ],
  },
  { id: "legal", label: "Legal Protection", price: 20 },
  {
    id: "extras",
    label: "Extras",
    children: [
      {
        id: "courtesy",
        label: "Courtesy Car",
        children: [
          { id: "car-standard", label: "Standard", price: 15 },
          { id: "car-upgrade", label: "Upgraded", price: 35 },
          {
            id: "car-extras",
            label: "Car Extras",
            children: [
              { id: "custom-colour", label: "Custom Colour", price: 10 },
              { id: "leather-seats", label: "Leather Seatc", price: 100 },
              { id: "sat-nav", label: "Built in Sat Nav", price: 80 },
              { id: "alloys", label: "Chrome Alloys", price: 40 },
            ],
          },
        ],
      },
      { id: "keys", label: "Key Cover", price: 12 },
      { id: "belongings", label: "Personal Belongings", price: 10 },
    ],
  },
];

function CoverOptions() {
  return (
    <div className={classes["cover-options-wrapper"]}>
      <h1>Cover options</h1>
      <CoverList options={options} />
    </div>
  );
}

export default CoverOptions;
