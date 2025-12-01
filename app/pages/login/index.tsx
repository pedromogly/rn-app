import { themes } from '@/app/global/themes';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Logo from '../../assets/diamantes.png';
import { styles } from './styles';

export default function LoginPage() {
  return (
    <View style={styles.container}>
        <View style={styles.boxTop}>
            <Image source={Logo} style={{width:120,height:120}}/>
            <Text style={{marginTop:15,fontSize:25,fontWeight:"bold",
                color:themes.colors.bgScreen
            }}>Bem Vindo</Text>
        </View>
        <View style={styles.boxMiddle}>
            <View style={styles.flexLine}>
                <TextInput placeholder='Username' style={styles.inputText}/>
                <MaterialIcons name="person" size={20} style={styles.iconStyle}/>
            </View>
            <View>
                <TextInput placeholder='Password' secureTextEntry={true} style={styles.inputText}/>
                <MaterialIcons name="lock" size={20} style={styles.iconStyle}/>
            </View> 
        </View>
        <View style={styles.boxBottom}>
            <TouchableOpacity style={styles.buttonStyle}>
                <Text style={{fontSize:20,color:themes.colors.bgScreen}}>Acessar</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
}