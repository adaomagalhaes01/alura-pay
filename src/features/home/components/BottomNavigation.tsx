import React from 'react';
import { Activity, House, UserRound, WalletCards, LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors } from '../../../theme/colors';

export type TabName='home'|'wallet'|'activity'|'profile';
const items:[TabName,string,LucideIcon][]=[['home','Início',House],['wallet','Carteira',WalletCards],['activity','Actividade',Activity],['profile','Perfil',UserRound]];
function NavItem({tab,title,Icon,selected,onPress}:{tab:TabName;title:string;Icon:LucideIcon;selected:boolean;onPress:(tab:TabName)=>void}){
 const progress=useSharedValue(selected?1:0);
 React.useEffect(()=>{progress.value=withSpring(selected?1:0,{damping:17,stiffness:180})},[selected,progress]);
 const pill=useAnimatedStyle(()=>({backgroundColor:interpolateColor(progress.value,[0,1],['rgba(255,255,255,0)','#EFEAFF']),transform:[{scale:0.96+progress.value*.04}]}));
 return <TouchableOpacity activeOpacity={.8} onPress={()=>onPress(tab)} style={s.touch} accessibilityRole="tab" accessibilityState={{selected}}>
   <Animated.View style={[s.item,pill]}><Icon size={19} color={selected?colors.primary:'#9D99AA'} strokeWidth={selected?2.5:2}/><Text style={[s.label,selected&&s.labelSelected]}>{title}</Text></Animated.View>
 </TouchableOpacity>;
}
export function BottomNavigation({selected,onSelect}:{selected:TabName;onSelect:(tab:TabName)=>void}){
 return <View style={s.bar}>{items.map(([tab,title,Icon])=><NavItem key={tab} tab={tab} title={title} Icon={Icon} selected={selected===tab} onPress={onSelect}/>)}</View>;
}
const s=StyleSheet.create({bar:{height:66,marginHorizontal:20,marginTop:7,marginBottom:5,backgroundColor:colors.surface,borderRadius:23,flexDirection:'row',alignItems:'center',justifyContent:'space-around',paddingHorizontal:5,shadowColor:'#30264C',shadowOffset:{width:0,height:5},shadowOpacity:.09,shadowRadius:13,elevation:7,borderWidth:1,borderColor:'rgba(234,231,241,.75)'},touch:{flex:1,alignItems:'center'},item:{height:49,minWidth:58,paddingHorizontal:8,borderRadius:17,alignItems:'center',justifyContent:'center',gap:3},label:{fontSize:9,fontWeight:'600',color:'#9D99AA'},labelSelected:{color:colors.primary,fontWeight:'800'}});
