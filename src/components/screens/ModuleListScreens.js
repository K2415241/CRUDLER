
import { StyleSheet} from 'react-native';
import Screen from '../layouts/Screen';
import ModuleList from '../entity/modules/ModuleList.js';


import initialModules from '../../data/modules.js';

const ModuleListScreen = () => {
  //Initialization-------
const modules = initialModules;
  //State---------

  //Handler------
const handleSelect = (module) => alert(`Item ${module.ModuleCode} selected`);
  //view-----

return (
    <Screen>
       <ModuleList modules={modules} onSelect={handleSelect}/>
      </Screen>
);
};


const styles = StyleSheet.create({
container: {},

});


export default ModuleListScreen;


