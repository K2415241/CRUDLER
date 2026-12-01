import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const RenderCount = ({ backgroundColor = 'dodgerblue', frontcolor = 'white' }) => {
    //State---------
    const renderCount = useRef(0);
    renderCount.current += 1;
    //Handler------
    //view-------
    return (
        <Text style={[styles.count, { backgroundColor, color: frontcolor }]}>
            Number of renders: {renderCount.current}
        </Text>
    );
}

const styles = StyleSheet.create({
    count: {
        padding: 5,
    },
});

export default RenderCount;