import {Pressable, StyleSheet, Text, View} from 'react-native';

const ModuleItem = ({module, onSelect}) => {
      //Initialization-------

  //State---------

  //Handler------

  //view-------

     return (

          <Pressable onPress={() => onSelect(module)}>
          <View style={styles.item}>
            <Text style={styles.text}>
            {module.ModuleCode} {module.ModuleName}
            </Text>
          </View>
          </Pressable>

  );
};

        const styles = StyleSheet.create({
            item: {
 padding: 15,
 borderTopWidth: 1,
 borderColor: '#ccc',
},
text: {
  fontSize: 16,
},

        });

        export default ModuleItem;