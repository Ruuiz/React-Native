import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import api from './src/Telas/api';

import Chat from './src/Telas/Chat';
import react from 'react';

//var XMLHttpRequest = require('xhr2');

// Pagina Principal
function HomeScreen({ navigation }) {
  const [filterEquipment, setFilterEquipment] = useState('');
  const [filterOrder, setFilterOrder] = useState('');
  const [filterTec, setFilterTec] = useState('');
  const [filterProc, setFilterProc] = useState('');
  
  const [data, setData] = useState();
  const [CopyData, setCopy] = useState();

  react.useEffect( ()=>{
    api.get("/").then((response) => {
    console.log("update");
    console.log(JSON.parse(response.data));

    setData(JSON.parse(response.data));
    setCopy(JSON.parse(response.data));
    });
  },[]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        api.post("/",{
          equipment: item.Processo,
          order: item.order,
          description: item.description,
          component: item.Palavra_Selecionada
        }).then(({data}) => {
          console.log(data)
          navigation.navigate('Chat', { proccess:data[0],  resp: data[1] })
      })
        //navigation.navigate('Chat', { pageTitle: item.equipment, order: item.order, description: item.description })
        
      }}
        style={styles.listItem}>
      <Text style={styles.listItemTitle}>{item.equipment}</Text>
      <Text style={styles.listItemText}>Descrição Equipamento: {item.descriptionEquip}</Text>
      <Text style={styles.listItemText}>Processo: {item.Processo}</Text>
      <Text style={styles.listItemText}>Data: {item.date}</Text>
      <Text style={styles.listItemText}>Ordem: {item.order}</Text>
      <Text style={styles.listItemText}>Descrição: {item.description}</Text>
      <Text style={styles.listItemText}>Tecnico: {item.tecnico}</Text>
    </TouchableOpacity>
  );

  const consulta=()=>{
    api.get("/").then((response) => {
      //console.log(response.data);
      console.log("update");
      
      //setAbertas(response.data);
      setData(JSON.parse(response.data));
      setCopy(JSON.parse(response.data));
    });
  };
  
  const resetFilters = () => {
    setFilterEquipment('');
    setFilterOrder('');
    setFilterTec('');
    setFilterProc('');
    setData(CopyData); // Resetar para os dados originais
  };

  const filterData = () => {
    const filteredData = CopyData.filter(item =>
      item.equipment.includes(filterEquipment) && item.order.includes(filterOrder) && item.tecnico.includes(filterTec) && item.Processo.includes(filterProc)
      );
      
    setData(CopyData);
    console.log("dentro do filter:" + data);
    console.log("dentro copy:" + CopyData);
    setData(filteredData);
  };

  return (
    <View style={{flex: 1}}>
      <View style={styles.headerView}>
      <Text style={styles.headerText}></Text>
      <Text style={styles.headerText}></Text>
        <Text style={styles.headerText}>Ordens para Análise</Text>
      </View>
      <View style={styles.container}>
        <View style={styles.filtersContainer}>
          <TextInput
            style={styles.filterInput}
            placeholder="Equipamento"
            value={filterEquipment}
            onChangeText={text => setFilterEquipment(text.toUpperCase())}
          />
          <TextInput
            style={styles.filterInput}
            placeholder="Ordem"
            value={filterOrder}
            onChangeText={text => setFilterOrder(text)}
          />
          <TextInput
            style={styles.filterInput}
            placeholder="Processo"
            value={filterProc}
            onChangeText={text => setFilterProc(text.toUpperCase())}
          />
          <TextInput
            style={styles.filterInput}
            placeholder="Tecnico"
            value={filterTec}
            onChangeText={text => setFilterTec(text.toUpperCase())}
          />
        </View>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.button} onPress={filterData}>
            <Text style={styles.buttonText}>Filtrar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={resetFilters}>
            <Text style={styles.buttonText}>Resetar Filtros</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={consulta}>
            <Text style={styles.buttonText}>Atualizar</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={item => item.order}
        />
      </View>
    </View>
  );
}


// Página de Histórico de Ordens
function OrderHistoryScreen() {
  return (
    <View style={styles.pageContainer}>
      <Text style={styles.pageText}>Pagina em Desenvolvimento</Text>
    </View>
  );
}

// BottomTabNavigator
const Tab = createBottomTabNavigator();

// StackNavigator para a navegação da FlatList para Chat
const Stack = createStackNavigator();

// Componente principal
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBarOptions={{
          activeTintColor: '#0d436b',
          inactiveTintColor: '#0d436b',
          style: {
            backgroundColor: '#0d436b',
          },
        }}
      >
        <Tab.Screen name="Abertas" component={HomeStackScreen} options={{ headerShown: false }}/>
        <Tab.Screen name="Historico" component={OrderHistoryScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// Componente de navegação para HomeScreen com a navegação da FlatList para Chat
function HomeStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }} // Remover o cabeçalho "Home"
      />
      <Stack.Screen name="Chat" component={Chat} />
    </Stack.Navigator>
  );
}

const styles = {
  headerView: {
    marginBottom: 5,
    paddingVertical: 20,
    backgroundColor: '#0d436b',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f0f0f0',
    paddingVertical: 2,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f0f0',
    
  },
  filtersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    
  },
  filterInput: {
    flex: 1,
    width: "30%",
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    marginRight: 8,
    paddingHorizontal: 8,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#0d436b',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0d436b',
  },
  listItemText: {
    color: '#666',
  },
  pageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0d436b',
  },
  pageText: {
    color: 'white',
  },

};

