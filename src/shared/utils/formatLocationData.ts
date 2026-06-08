type FormattedDataProp = {
  data: any;
};

const formatLocationData = ({ data }: FormattedDataProp) => {
  const componentsMap: Record<string, string> = {};

  data?.addressComponents?.forEach((comp: any) => {
    comp.types.forEach((type: string) => {
      componentsMap[type] = comp.longText;
    });
  });

  return componentsMap;
};

export default formatLocationData;