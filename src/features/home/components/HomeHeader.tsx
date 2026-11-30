import { Menu, Plus } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../../theme/colors';

export function HomeHeader({onMenu,onAdd}:{onMenu:()=>void;onAdd:()=>void}){
  return <View style={s.row}>
    <TouchableOpacity onPress={onMenu} style={s.sideButton} accessibilityLabel="Abrir menu"><Menu size={22} color={colors.text}/></TouchableOpacity>
    <View style={s.titleBlock}><Text style={s.title}>Minha Carteira</Text><Text style={s.subtitle}>Os seus pagamentos e movimentos</Text></View>
    <TouchableOpacity onPress={onAdd} style={[s.sideButton,s.add]} accessibilityLabel="Adicionar dinheiro"><Plus size={22} color={colors.primary}/></TouchableOpacity>
  </View>;
}
const s=StyleSheet.create({row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:20,paddingTop:8,paddingBottom:12},sideButton:{width:42,height:42,borderRadius:15,alignItems:'center',justifyContent:'center',backgroundColor:colors.surface},add:{backgroundColor:'#F0EBFF'},titleBlock:{alignItems:'center',flex:1},title:{fontSize:19,fontWeight:'800',color:colors.text,letterSpacing:-.3},subtitle:{fontSize:11,color:colors.muted,marginTop:4}});
