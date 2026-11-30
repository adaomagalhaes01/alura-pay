import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowDownToLine } from 'lucide-react-native';
import Animated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { HomeHeader } from '../components/HomeHeader';
import { WalletCard } from '../components/WalletCard';
import { RecentTransactions, Tx } from '../components/RecentTransactions';
import { BottomNavigation, TabName } from '../components/BottomNavigation';
import { SideDrawer } from '../components/SideDrawer';
import { colors } from '../../../theme/colors';

export default function HomeScreen(){
 const router=useRouter(); const [menuOpen,setMenuOpen]=useState(false);const drawerProgress=useSharedValue(0);
 const homeStyle=useAnimatedStyle(()=>({transform:[{translateX:drawerProgress.value*34},{scale:1-drawerProgress.value*.025}],borderRadius:drawerProgress.value*22}));
 const overlayStyle=useAnimatedStyle(()=>({opacity:interpolate(drawerProgress.value,[0,1],[0,.42])}));
 function closeDrawer(){drawerProgress.value=withTiming(0,{duration:240},finished=>{if(finished)runOnJS(setMenuOpen)(false)})}
 const go=(tab:TabName)=>router.replace(tab==='home'?'/home':`/${tab}` as '/wallet'|'/activity'|'/profile');
 return <SafeAreaView style={s.safe}>
   <Animated.View pointerEvents={menuOpen?'none':'auto'} style={[s.main,homeStyle]}>
     <HomeHeader onMenu={()=>{setMenuOpen(true);drawerProgress.value=withSpring(1,{damping:22,stiffness:150})}} onAdd={()=>router.push('/load')}/>
     <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
       <TouchableOpacity style={s.greeting} activeOpacity={.75} onPress={()=>go('profile')}>
         <View style={s.avatar}><Text style={s.avatarLetter}>A</Text></View>
         <View><Text style={s.greetSmall}>Olá,</Text><Text style={s.greetName}>Adão</Text></View>
       </TouchableOpacity>
       <WalletCard/>
       <TouchableOpacity style={s.topUp} activeOpacity={.8} onPress={()=>router.push('/load')}><View style={s.topUpIcon}><ArrowDownToLine size={16} color={colors.primary}/></View><Text style={s.topUpText}>Carregar carteira</Text></TouchableOpacity>
       <RecentTransactions onViewAll={()=>go('activity')} onSelect={(tx:Tx)=>Alert.alert(tx.name,`${tx.time} · ${tx.category}\n${tx.amount}\n\nMovimento demonstrativo.`)}/>
     </ScrollView>
     <BottomNavigation selected="home" onSelect={go}/>
   </Animated.View>
   {menuOpen&&<><Animated.View pointerEvents="none" style={[s.overlay,overlayStyle]}/><Pressable accessibilityLabel="Fechar menu" style={s.overlayPress} onPress={closeDrawer}/></>}
   <SideDrawer progress={drawerProgress} selected="home" onSelect={tab=>{closeDrawer();setTimeout(()=>go(tab),240)}} onAction={action=>{closeDrawer();if(action==='logout')setTimeout(()=>router.replace('/'),240);else Alert.alert(action==='settings'?'Definições':'Ajuda e suporte','Esta opção estará disponível numa próxima etapa.')}}/>
 </SafeAreaView>;
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:colors.background},main:{flex:1,overflow:'hidden'},scroll:{paddingTop:4,paddingBottom:5},greeting:{flexDirection:'row',alignItems:'center',gap:10,marginHorizontal:22,marginTop:4,marginBottom:3},avatar:{width:36,height:36,borderRadius:18,alignItems:'center',justifyContent:'center',backgroundColor:'#E8E0FF',borderWidth:1,borderColor:'#D9CCFF'},avatarLetter:{fontSize:14,fontWeight:'800',color:colors.primaryDark},greetSmall:{fontSize:10,color:colors.muted,lineHeight:13},greetName:{fontSize:13,fontWeight:'700',color:colors.text},topUp:{alignSelf:'center',marginTop:-3,marginBottom:8,flexDirection:'row',alignItems:'center',gap:7,paddingVertical:7,paddingHorizontal:12,borderRadius:15,backgroundColor:'#F0EBFF'},topUpIcon:{width:24,height:24,borderRadius:9,alignItems:'center',justifyContent:'center',backgroundColor:colors.surface},topUpText:{fontSize:11,fontWeight:'700',color:colors.primary},overlay:{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'#16121F',zIndex:5},overlayPress:{position:'absolute',top:0,left:0,right:0,bottom:0,zIndex:6}});
