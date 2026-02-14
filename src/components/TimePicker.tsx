import React, { useState } from 'react';
import { Button } from 'react-native-paper';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { View } from 'react-native';

export default function TimePicker({time,setTime}:{time:Date,setTime:(time:Date)=>void}) {
  const [visible, setVisible] = useState(false);


  const handleConfirm = (selectedDate: Date) => {
    setTime(selectedDate);
    setVisible(false);
  };

  return (
    <View>
      <Button   onPress={() => setVisible(true)}  >
       { time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toString()}
      </Button>
      <DateTimePickerModal
        isVisible={visible}
        mode="time"
        onConfirm={handleConfirm}
        onCancel={() => setVisible(false)}
      />
    </View>
  );
}
