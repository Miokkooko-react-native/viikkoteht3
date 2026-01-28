import React from 'react';
import { Appbar } from 'react-native-paper';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

const MainAppbar: React.FC<NativeStackHeaderProps> = ({ navigation, back, options, route }) => {
    const title = options.title ?? route.name;
    return (
        <Appbar.Header mode='center-aligned' elevated={true}>
             {back ? <Appbar.Action icon="arrow-left" onPress={navigation.goBack} /> : null}
            <Appbar.Content title={title} />
            {!back ? <Appbar.Action icon="arrow-right" onPress={() => navigation.navigate('SecondScreen')} /> : null}
        </Appbar.Header>
    );
};
export default MainAppbar;
