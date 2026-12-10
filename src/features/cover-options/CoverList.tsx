import { useState } from "react";

export type CoverOption = {
  id: string;
  label: string;
  price?: number; // only leaves have a price
  children?: CoverOption[];
};

type CoverListProps = {
  options: CoverOption[];
};

type CoverListUlProps = {
  options: CoverOption[];
  onChange: (value: string) => void;
  valueSet: Set<string>;
  optionsMap: OptionsMap;
};

type OptionsMapEntry = {
  id: string;
  controls: string[];
};

type OptionsMap = Map<string, OptionsMapEntry>;

const getParentChecked = (
  node: OptionsMapEntry | undefined,
  valueSet: Set<string>,
) => {
  if (!node) {
    return;
  }

  const controls = node?.controls;

  if (node?.controls.length) {
    const allChildrenChecked = controls?.every((item) => valueSet.has(item));

    if (allChildrenChecked) {
      return true;
    }
  }

  return false;
};

export function CoverList({ options }: CoverListProps) {
  const [values, setValues] = useState<string[]>([]);
  const valueSet = new Set(values);
  const optionsMap: OptionsMap = new Map();

  const addItemToOptionsMap = (option: CoverOption) => {
    optionsMap.set(option.id, { id: option.id, controls: [] });

    if (option.children?.length) {
      for (const child of option.children) {
        addItemToOptionsMap(child);
      }
    }
  };

  for (const option of options) {
    addItemToOptionsMap(option);
  }

  const addControlsToMap = (option: CoverOption) => {
    const node = optionsMap.get(option.id);

    const walkChildren = (option: CoverOption, parentNode: OptionsMapEntry) => {
      if (!option.children?.length) {
        parentNode.controls.push(option.id);
        return;
      }

      for (const child of option.children) {
        walkChildren(child, parentNode);
      }
    };

    if (option.children?.length) {
      for (const child of option.children) {
        if (node) {
          walkChildren(child, node);
          addControlsToMap(child);
        }
      }
    }
  };

  for (const option of options) {
    addControlsToMap(option);
  }

  const onChange = (value: string) => {
    const node = optionsMap.get(value);
    if (node?.controls.length === 0) {
      if (!valueSet.has(value)) {
        setValues([...values, value]);
      } else {
        valueSet.delete(value);
        setValues(Array.from(valueSet));
      }
    }

    if (node?.controls?.length) {
      const allChildrenChecked = getParentChecked(node, valueSet);

      for (const item of node.controls) {
        if (allChildrenChecked) {
          valueSet.delete(item);
        } else {
          valueSet.add(item);
        }
      }

      setValues(Array.from(valueSet));
    }
  };

  console.dir(optionsMap);

  return (
    <CoverListUl
      options={options}
      onChange={onChange}
      valueSet={valueSet}
      optionsMap={optionsMap}
    />
  );
}

const CoverListUl = ({
  options,
  onChange,
  valueSet,
  optionsMap,
}: CoverListUlProps) => {
  return (
    <ul>
      {options.map((option) => {
        const checked = valueSet.has(option.id);
        const node = optionsMap.get(option.id);
        const parentChecked = getParentChecked(node, valueSet);

        return (
          <li key={option.id}>
            <input
              type="checkbox"
              id={option.id}
              name={option.id}
              value={option.id}
              onChange={(e) => onChange(e?.target?.value)}
              checked={checked || parentChecked}
            />
            <label htmlFor={option.id}>{option.label}</label>

            {option.price && <span> £{option.price}</span>}

            {option.children && (
              <CoverListUl
                options={option.children}
                onChange={onChange}
                optionsMap={optionsMap}
                valueSet={valueSet}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
};

/*

    <ul>
        <li>
            <input type="checkbox" id="cover-breakdown" name="cover" value="breakdown" />
            <label htmlFor="cover-breakdown">Breakdown Cover</label>
            <ul>
                <li>
                    <input type="checkbox" id="cover-roadside" name="cover" value="roadside" />
                    <label htmlFor="cover-roadside">Roadside</label>
                </li>
                <li>
                    <input type="checkbox" id="cover-recovery" name="cover" value="recovery" />
                    <label htmlFor="cover-recovery">National Recovery</label>
                </li>
                <li>
                    <input type="checkbox" id="cover-at-home" name="cover" value="at-home" />
                    <label htmlFor="cover-at-home">At Home</label>
                </li>
            </ul>
        </li>
        <li>
            <input type="checkbox" id="cover-legal" name="cover" value="legal" />
            <label htmlFor="cover-legal">Legal Protection</label>
        </li>
        <li>
            <input type="checkbox" id="cover-extras" name="cover" value="extras" />
            <label htmlFor="cover-extras">Extras</label>
            <ul>
                <li>
                    <input type="checkbox" id="cover-courtesy" name="cover" value="courtesy" />
                    <label htmlFor="cover-courtesy">Courtesy Car</label>
                    <ul>
                        <li>
                            <input type="checkbox" id="cover-car-standard" name="cover" value="car-standard" />
                            <label htmlFor="cover-car-standard">Standard</label>
                        </li>
                        <li>
                            <input type="checkbox" id="cover-car-upgrade" name="cover" value="car-upgrade" />
                            <label htmlFor="cover-car-upgrade">Upgraded</label>
                        </li>
                    </ul>
                </li>
                <li>
                    <input type="checkbox" id="cover-keys" name="cover" value="keys" />
                    <label htmlFor="cover-keys">Key Cover</label>
                </li>
                <li>
                    <input type="checkbox" id="cover-belongings" name="cover" value="belongings" />
                    <label htmlFor="cover-belongings">Personal Belongings</label>
                </li>
            </ul>
        </li>
    </ul>



    const state = new Set([1,2,3,5,6])

*/
