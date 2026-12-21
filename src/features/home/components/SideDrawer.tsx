import { useWindowDimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Activity, ArrowRight, CircleHelp, House, LogOut, Settings2, UserRound, WalletCards } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import Animated, { SharedValue, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { colors } from '../../../theme/colors';
import { localStore } from '../../../services/localStore';
import type { TabName } from './BottomNavigation';

type Entry={title:string;icon:LucideIcon;tab?:TabName;action?:'settings'|'help'|'logout'};
const primary:Entry[]=[{title:'Início',icon:House,tab:'home'},{title:'Minha Carteira',icon:WalletCards,tab:'wallet'},{title:'Actividades',icon:Activity,tab:'activity'},{title:'Perfil',icon:UserRound,tab:'profile'}];
export function SideDrawer({progress,selected,onSelect,onAction}:{progress:SharedValue<number>;selected:TabName;onSelect:(tab:TabName)=>void;onAction:(action:'settings'|'help'|'logout')=>void}){
 const {width}=useWindowDimensions();const drawerWidth=Math.min(width*.84,360);const account=localStore.getAccount();
 const animated=useAnimatedStyle(()=>({transform:[{translateX:interpolate(progress.value,[0,1],[-drawerWidth,0])}]}));
 return <Animated.View style={[s.drawer,{width:drawerWidth},animated]}><SafeAreaView style={s.safe}>
   <View style={s.profileHead}>
     <View style={s.avatar}><Text style={s.avatarText}>{account?.fullName.charAt(0).toLocaleUpperCase()||'A'}</Text></View>
     <View style={s.identity}><Text style={s.name}>{account?.fullName||'Passageiro'}</Text><Text style={s.caption}>Conta ALURA Pay</Text></View>
     <TouchableOpacity onPress={()=>onSelect('profile')} style={s.profileButton} accessibilityLabel="Abrir perfil"><ArrowRight size={17} color={colors.primary}/></TouchableOpacity>
   </View>
   <View style={s.separator}/>
   <View style={s.navigation}>{primary.map(item=><DrawerItem key={item.title} item={item} selected={item.tab===selected} onPress={()=>item.tab&&onSelect(item.tab)}/>)}</View>
   <View style={s.bottom}><View style={s.separator}/>{[
     {title:'Definições',icon:Settings2,action:'settings' as const},{title:'Ajuda e suporte',icon:CircleHelp,action:'help' as const},{title:'Terminar sessão',icon:LogOut,action:'logout' as const},
   ].map(item=><DrawerItem key={item.title} item={item} selected={false} onPress={()=>onAction(item.action)}/>)}</View>
 </SafeAreaView></Animated.View>;
}
function DrawerItem({item,selected,onPress}:{item:Entry;selected:boolean;onPress:()=>void}){const Icon=item.icon;return <TouchableOpacity activeOpacity={.75} onPress={onPress} style={[s.item,selected&&s.itemSelected]}><View style={[s.selection,selected&&s.selectionOn]}/><Icon size={19} color={selected?colors.primary:'#858194'} strokeWidth={selected?2.4:1.9}/><Text style={[s.itemText,selected&&s.itemTextSelected]}>{item.title}</Text></TouchableOpacity>}
const s=StyleSheet.create({drawer:{position:'absolute',left:0,top:0,bottom:0,zIndex:20,backgroundColor:colors.surface,borderTopRightRadius:25,borderBottomRightRadius:25,shadowColor:'#211834',shadowOpacity:.16,shadowRadius:20,shadowOffset:{width:7,height:0},elevation:15,overflow:'hidden'},safe:{flex:1,paddingHorizontal:17,paddingTop:11,paddingBottom:8},profileHead:{flexDirection:'row',alignItems:'center',paddingVertical:18,gap:11},avatar:{width:48,height:48,borderRadius:24,alignItems:'center',justifyContent:'center',backgroundColor:'#E8E0FF'},avatarText:{fontSize:18,fontWeight:'800',color:colors.primaryDark},identity:{flex:1},name:{fontSize:15,fontWeight:'800',color:colors.text},caption:{fontSize:11,color:colors.muted,marginTop:4},profileButton:{height:34,width:34,borderRadius:12,backgroundColor:'#F1EDFF',alignItems:'center',justifyContent:'center'},separator:{height:1,backgroundColor:colors.border,marginVertical:8},navigation:{paddingTop:8,gap:5},item:{height:49,flexDirection:'row',alignItems:'center',gap:12,paddingHorizontal:12,borderRadius:14},itemSelected:{backgroundColor:'#F2EEFF'},selection:{position:'absolute',left:0,top:12,bottom:12,width:3,borderRadius:3},selectionOn:{backgroundColor:colors.primary},itemText:{fontSize:13,fontWeight:'600',color:'#696678'},itemTextSelected:{color:colors.primary,fontWeight:'800'},bottom:{marginTop:'auto',gap:4}});
