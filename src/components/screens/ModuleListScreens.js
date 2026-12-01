import { useState }from 'react';
import { StyleSheet} from 'react-native';
import Screen from '../layouts/Screen';
import ModuleList from '../entity/modules/ModuleList.js';
import RenderCount from '../UI/RenderCount.js';
import initialModules from '../../data/modules.js';

const ModuleListScreen = () => {
  //Initialization-------

  //State---------
    const [modules, setModules ] = useState(initialModules);

  //Handler------
const handleDelete = (module) => 
  setModules(modules.filter((item) => item.ModuleID !== module.ModuleID));


 



//view-------
  

return (
  <Screen>
    <RenderCount />
    <ModuleList modules={modules} onSelect={handleDelete} />
  </Screen>
);
};



const styles = StyleSheet.create({})


export default ModuleListScreen;


