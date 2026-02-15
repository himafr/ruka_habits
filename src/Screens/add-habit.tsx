import {
  frequencyOptions,
  frequencyType,
  useAddHabit,
} from "../hooks/useAddHabit";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
  ActivityIndicator,
  Button,
  SegmentedButtons,
  Switch,
  Text,
  TextInput,
} from "react-native-paper";
import TimePicker from "../components/TimePicker";
export default function addHabitScreen() {

  const {
    description,
    handleSubmit,
    selectedFrequency,
    setDescription,
    setSelectedFrequency,
    setTitle,
    title,
    isLoading,
    notification_enabled,notification_time,setNotification_enabled,setNotification_time
  } = useAddHabit();

  function onToggle(v:boolean){
    setNotification_enabled(v?1:0);
  }

  return (
    <View style={styles.container} >
      <TextInput
        label="عنوان"
        mode="outlined"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        label="وصف"
        mode="outlined"
        style={styles.input}
        onChangeText={setDescription}
        value={description}
      />
      <View style={styles.freqContainer}>
        <SegmentedButtons
          value={selectedFrequency}
          onValueChange={(v) => setSelectedFrequency(v as frequencyType)}
          buttons={frequencyOptions.map((option) => ({
            value: option,
            label: option=="daily"?"يومي":option=="weekly"?"اسبوعي":"شهري",
          }))}
        />
      </View>
      {/* TODO add loading state and error handling */}
<View style={{ flexDirection: 'row', alignItems: 'center', padding: 10,justifyContent:"space-around" }}>

      <TimePicker setTime={setNotification_time} time={notification_time}  />

      <Switch value={notification_enabled?true:false} onValueChange={onToggle} />
</View>
      
      <Button
        mode="contained"
        onPress={handleSubmit}
        disabled={!title || !description || isLoading}
      >
        {isLoading ? <ActivityIndicator color="white" /> : "اضافة عاده"}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
    direction:"rtl"
  },
  input: {
    marginBottom: 16,
     writingDirection: "rtl",
      textAlign: "right" 
  },
  freqContainer: {
    marginBottom: 24,
  },
});
