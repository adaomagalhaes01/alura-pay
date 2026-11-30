import { LinearGradient } from 'expo-linear-gradient';
import { CreditCard, MoveRight } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
export function BrandMark({small=false}:{small?:boolean}){return <View style={s.row}><LinearGradient colors={[colors.primary,colors.secondary]} style={[s.icon,small&&s.iconSmall]}><CreditCard color="white" size={small?19:24} strokeWidth={2.2}/><View style={s.arrow}><MoveRight color="white" size={10}/></View></LinearGradient><Text style={[s.wordmark,small&&s.wordmarkSmall]}>ALURA <Text style={s.pay}>Pay</Text></Text></View>}
const s=StyleSheet.create({row:{alignItems:'center',flexDirection:'row',gap:10},icon:{width:48,height:48,borderRadius:16,alignItems:'center',justifyContent:'center'},iconSmall:{width:36,height:36,borderRadius:12},arrow:{position:'absolute',right:2,bottom:7},wordmark:{fontSize:20,fontWeight:'800',letterSpacing:-.6,color:colors.text},wordmarkSmall:{fontSize:17},pay:{color:colors.primary}});
