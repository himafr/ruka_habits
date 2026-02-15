import React, { useState } from 'react';
import { Button } from 'react-native-paper';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { View } from 'react-native';

export default function TimePicker({time,setTime,isVisible}:{time:Date,setTime:(time:Date)=>void;isVisible?:boolean}) {
  const [visible, setVisible] = useState(false);


  const handleConfirm = (selectedDate: Date) => {
    setTime(selectedDate);
    setVisible(false);
  };
  function handleVisible(){
if(isVisible)return;
setVisible(v=>!v)
  }
const btnText= time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return (
    <View>
      <Button   onPress={handleVisible}  >
       {btnText.split(" ")[0] +"  "}
       {btnText.split(" ")[1]=="PM"?"مساءا":"صباحا"}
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
