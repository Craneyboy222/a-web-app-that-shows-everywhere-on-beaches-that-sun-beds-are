import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  selectedTime: moment.Moment | null;
  onChange: (time: moment.Moment | null, timeString: string) => void;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ selectedTime, onChange }) => {
  return <TimePicker value={selectedTime} onChange={onChange} aria-label="time picker" />;
};

export default CustomTimePicker;
