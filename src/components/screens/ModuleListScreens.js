
import { ScrollView, Pressable, StyleSheet, Text, View } from 'react-native';
import Screen from '../layouts/Screen';

import initialModules from '../../data/modules.js';

const ModuleListScreen = () =>{
  //Initialization-------
const modules = initialModules;
  //State---------

  //Handler------
const handleSelect = () => alert('Item Selected');
  //view-----

return (
    <Screen>
         <ScrollView style={styles.container}> 
      {modules.map((module) => {
        return (
          <Pressable key={module.ModuleCode} onPress={handleSelect}>
          <View style={styles.item}>
            <Text style={styles.text}>
            {module.ModuleCode} {module.ModuleName}
            </Text>
          </View>
          </Pressable>
        );
      })}
         </ScrollView>
      </Screen>
);
};


const styles = StyleSheet.create({
container: {},
item: {
 padding: 15,
 borderTopWidth: 1,
 borderColor: '#ccc',
},
text: {
  fontSize: 16,
},

});




export default ModuleListScreen;