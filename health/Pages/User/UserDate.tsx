import DateTimePickerModel from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import React, { useEffect, useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";
const UserDate = () => {
    const [doctorsList, setDoctorsList] = useState<Array<{ label: string; value: string }>>([]);
    useEffect(() => {
        fetch('http://10.0.2.2:3000/doctors', {method: 'GET'})
            .then(response => response.json())
            .then(data => {
                const formattedData = data.map((doctor: any) => ({
                    label: `${doctor.name} ${doctor.surname}`,
                    value: doctor._id,
                }));
                setDoctorsList(formattedData);
            })
            .catch(error => console.error('Veri alınamadı:', error));
    }, []);
    const [doctor, setDoctor] = useState<String>();
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<Date | null>(null);
    const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
    const [showTimePicker, setShowTimePicker] = useState<boolean>(false);

    const handleDateChange = (date: Date | undefined) => {
        setShowDatePicker(false);
        if (date) {
            setSelectedDate(date);
        }
    };

    const handleTimeChange = (time: Date | undefined) => {
        setShowTimePicker(false);
        if (time) {
            setSelectedTime(time);
        }
    };

    return (
        <View style={style.MainPage}>
            <Text>Randevu Oluştur</Text>
            <View style={style.pickerStyle}>
                <Picker selectedValue={doctor} onValueChange={(itemValue, itemIndex) => setDoctor(itemValue)}>
                    <Picker.Item label="Doktor Seçin" value="boş"/>
                    {doctorsList.map(doctor => (
                        <Picker.Item key={doctor.value} label={doctor.label} value={doctor.value} />
                    ))}
                </Picker>
            </View>
            <Pressable style={style.Inputstyle} onPress={() => setShowDatePicker(true)}>
                <Text>{selectedDate ? selectedDate.toLocaleDateString() : "Tarih Seç"}</Text>
            </Pressable>
            {showDatePicker && (
                <DateTimePickerModel
                    minimumDate={new Date()}
                    value={selectedDate || new Date()}
                    mode="date"
                    onChange={(event, date) => handleDateChange(date)}
                />
            )}
            <Pressable style={style.Inputstyle} onPress={() => setShowTimePicker(true)}>
                <Text>{selectedTime ? selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Saat Seç"}</Text>
            </Pressable>
            {showTimePicker && (
                <DateTimePickerModel
                    value={selectedTime || new Date()}
                    mode="time"
                    onChange={(event, time) => handleTimeChange(time)}
                />
            )}
            <Button title="Oluştur" />
        </View>
    );
}

const style = StyleSheet.create({
    MainPage: {
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        gap: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Inputstyle: {
        width: 200,
        height: 50,
        backgroundColor: '#DFE2EC',
        borderRadius: 16,
        paddingLeft: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    pickerStyle: {
        width: 200,
        backgroundColor: '#DFE2EC',
        borderRadius: 16
    },
});

export default UserDate;
