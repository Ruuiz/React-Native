import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import api from './api';

//Pagina do Chat
function PageScreen({ route }) {
  const { resp: initialOrder, proccess: processo} = route.params;
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [responseOptions, setResponseOptions] = useState([]);

  const flatListRef = useRef(null);
  
  //funcao para dar scroll para baixo
  const scrollToBottom = () => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  };

  //funcao para consultar a resposta ao servidor
  const consulta = function(input) {
    scrollToBottom();
    console.log("Enviando requisição ao servidor...");
    console.log('inputMessage: ' + input);
    console.log("message"+messages[messages.length - 1]?.text)
    console.log("message"+messages[messages.length - 2]?.text)
    console.log("message"+messages[messages.length - 3]?.text)
    console.log("message"+messages[messages.length - 4]?.text)
    
    
    if(input == "Sim"  && messages[messages.length - 2]?.text != "Nao")
    {
      addMessage("Obrigado por utilizar o chatbot", false, 'robot');
      setResponseOptions(["Voltar para Inicio"]);
      scrollToBottom();
    }
    else if(input == "Voltar para Inicio")
    {
      navigation.navigate('App');
    }
    else if(input == "Nao" && messages[messages.length - 2 ]?.text != "Nao")
    {
      addMessage("Desculpe nao conseguir ajudar. \nDeseja tentar novamente?", false, 'robot');
      setResponseOptions(["Sim","Nao"]);
      scrollToBottom();
    }
    else if(input == "Nao" && messages[messages.length - 2 ]?.text == "Nao")
    {
      addMessage("Desculpe nao conseguir ajudar.", false, 'robot');
      navigation.navigate('Home', {})
      scrollToBottom();
    }
    else if(input == "Sim")
    {
      input = initialOrder;
      scrollToBottom();
    }
    if(input != "Sim" && input != "Nao"  ){
      // Pega a última mensagem do usuário
      const ultimaMensagemUsuario = input;
      
      api.post("/chat", {
        component: initialOrder,
        ultimaMensagemUsuario,
        processo
      })
      .then(({ data }) => {
        console.log("Resposta do servidor:", data);
    
        // Obtém o vetor de itens do servidor
        const itensDoServidor = data || [];
        // Atualiza as opções de resposta com os itens do servidor
        setResponseOptions(itensDoServidor);
    
        // Adiciona a resposta do servidor como mensagem ao usuário
        const respostaServidor = "";
        
        if(itensDoServidor[0] == "Sim")
        {
          addMessage("Ajudou na resolução do problema?", false, 'robot');
          scrollToBottom();
        }
        else{
          
          addMessage("Escolha uma das opções abaixo:", false, 'robot');
          scrollToBottom();
          
        }
        
      })
      .catch(error => {
        console.error("Erro na requisição ao servidor:", error);
        addMessage("Ops, ocorreu um erro na comunicação com o servidor.", false, 'robot');
        scrollToBottom();
      });
    }
  };
  
  useEffect(() => {
    addMessage(`Bem-vindo à página de analise do componente: ${initialOrder}`, false, 'robot');
    consulta(initialOrder);
  }, [initialOrder]);

  const addMessage = (text, isUser = false, icon = 'robot') => {
    setMessages(prevMessages => [
      ...prevMessages,
      { text, isUser, icon, key: Math.random().toString() },
    ]);
  };

  //funcao que atribui a mensagem ao chat
  const handleSendMessage = (message) => {
    addMessage(message, true, 'user');

    const lowerCaseMessage = message.toLowerCase();

    scrollToBottom();
  };

  const handleTextInputChange = (text) => {
    setInputMessage(text);
    scrollToBottom();
  };

  const handleTextInputSubmit = () => {
    if (inputMessage.trim() === '') {
      return;
    }
    
    handleSendMessage(inputMessage);
    consulta(inputMessage.toUpperCase());
    setInputMessage('');
    scrollToBottom();

};

  const handleButtonResponse = (response) => {
    handleSendMessage(response);
    setResponseOptions([]);
    consulta(response);
    scrollToBottom();
  };


  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  return (
    <KeyboardAvoidingView
      style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#0d436b' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <FlatList
        ref={flatListRef} // Adiciona uma referência ao FlatList
        style={{ flex: 1, paddingHorizontal: 16 }}
        data={messages}
        renderItem={({ item }) => (
          <View style={{ alignItems: item.isUser ? 'flex-end' : 'flex-start', marginVertical: 4 }}>
            <View
              style={{
                backgroundColor: item.isUser ? '#4caf50' : '#2196f3',
                padding: 8,
                borderRadius: 8,
                maxWidth: '70%',
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              {item.isUser ? (
                <Ionicons name="person" size={20} color="white" style={{ marginRight: 8 }} />
              ) : (
                <MaterialCommunityIcons name={item.icon} size={20} color="white" style={{ marginRight: 8 }} />
              )}
              <Text style={{ color: 'white' }}>{item.text}</Text>
            </View>
          </View>
        )}
      />

      {responseOptions.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', paddingHorizontal: 16 }}>
          {responseOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={{ backgroundColor: '#2196f3', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginBottom: 16 }}
              onPress={() => handleButtonResponse(option)}
            >
              <Text style={{ color: 'white' }}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16, paddingHorizontal: 8 }}>
        <TextInput
          style={{ flex: 1, height: 40, borderColor: 'gray', borderWidth: 1, borderRadius: 8, marginRight: 8, paddingHorizontal: 8, color: 'white' }}
          placeholder="Digite uma mensagem..."
          placeholderTextColor="#ccc"
          value={inputMessage}
          onChangeText={handleTextInputChange}
          onSubmitEditing={handleTextInputSubmit}
        />
        <TouchableOpacity
          style={{ padding: 10, backgroundColor: '#2196f3', borderRadius: 8 }}
          onPress={handleTextInputSubmit}
        >
          <Text style={{ color: 'white' }}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export default PageScreen;