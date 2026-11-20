import { Select } from "../Select";
import {
  getInstrument,
  getTuning,
  getInstrumentList,
  type Instrument,
  type Tuning,
} from "@/context/instrument-rack";

interface InstrumentSelectorProps {
  instrument: Instrument;
  tuning: Tuning;
  handleChange: (newInstrument: Instrument, newTuning: Tuning) => void;
  className?: string;
}

export function InstrumentSelector({
  instrument,
  tuning,
  className = "",
  handleChange,
}: InstrumentSelectorProps) {
  const swapInstrument = (newInstrument: string) => {
    handleChange(
      getInstrument(newInstrument),
      getTuning(newInstrument, "standard"),
    );
  };

  const swapTuning = (newTuning: string) => {
    handleChange(instrument, getTuning(instrument.slug, newTuning));
  };

  return (
    <div className={className}>
      <Select
        value={instrument.slug}
        options={getInstrumentList()}
        name="instrument"
        label="Instrument"
        onChange={(e) => swapInstrument(e.currentTarget.value)}
      />
      <Select
        value={tuning.slug}
        options={instrument.tunings}
        name="tuning"
        label="Tuning"
        onChange={(e) => swapTuning(e.currentTarget.value)}
      />
    </div>
  );
}
