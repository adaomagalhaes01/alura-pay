import { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { BottomNavigation, TabName } from '../components/BottomNavigation';
import { colors } from '../../../theme/colors';

export function SecondaryTabScreen({title,selected,children}:{title:string;selected:TabName;children:ReactNode}){
 const router=useRouter();const go=(tab:TabName)=>router.replace(tab==='home'?'/home':`/${tab}` as '/wallet'|'/activity'|'/profile');
 return <SafeAreaView style={s.safe}><View style={s.header}><TouchableOpacity onPress={()=>go('home')} style={s.back}><ArrowLeft size={19} color={colors.text}/></TouchableOpacity><Text style={s.title}>{title}</Text><View style={s.spacer}/></View><ScrollView contentContainerStyle={s.body}>{children}</ScrollView><BottomNavigation selected={selected} onSelect={go}/></SafeAreaView>;
}
export const secondaryStyles=StyleSheet.create({intro:{fontSize:13,lineHeight:20,color:colors.muted},profileCard:{backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:20,padding:18,flexDirection:'row',alignItems:'center',gap:12},avatar:{width:48,height:48,borderRadius:24,backgroundColor:'#E8E0FF',alignItems:'center',justifyContent:'center'},avatarText:{fontSize:17,fontWeight:'800',color:colors.primaryDark},profileName:{fontSize:15,fontWeight:'800',color:colors.text},small:{fontSize:11,color:colors.muted,marginTop:3}});
const s=StyleSheet.create({safe:{flex:1,backgroundColor:colors.background},header:{height:62,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:20},back:{width:40,height:40,borderRadius:14,backgroundColor:colors.surface,alignItems:'center',justifyContent:'center'},title:{fontSize:19,fontWeight:'800',color:colors.text},spacer:{width:40},body:{paddingBottom:20}});
