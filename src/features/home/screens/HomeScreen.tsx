import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowDownToLine, BusFront, ChevronRight, TicketCheck } from 'lucide-react-native';
import Animated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { HomeHeader } from '../components/HomeHeader';
import { WalletCard } from '../components/WalletCard';
import { RecentTransactions, Tx } from '../components/RecentTransactions';
import { BottomNavigation, TabName } from '../components/BottomNavigation';
import { SideDrawer } from '../components/SideDrawer';
import { colors } from '../../../theme/colors';
import { localStore } from '../../../services/localStore';

export default function HomeScreen(){
 const router=useRouter(); const [menuOpen,setMenuOpen]=useState(false);const [logoutConfirm,setLogoutConfirm]=useState(false);const [account]=useState(()=>localStore.getAccount());const [nextReservation]=useState(()=>localStore.getReservations()[0]??null);const drawerProgress=useSharedValue(0);
 const homeStyle=useAnimatedStyle(()=>({transform:[{translateX:drawerProgress.value*34},{scale:1-drawerProgress.value*.025}],borderRadius:drawerProgress.value*22}));
 const overlayStyle=useAnimatedStyle(()=>({opacity:interpolate(drawerProgress.value,[0,1],[0,.42])}));
 function closeDrawer(){drawerProgress.value=withTiming(0,{duration:240},finished=>{if(finished)runOnJS(setMenuOpen)(false)})}
 const go=(tab:TabName)=>router.replace(tab==='home'?'/home':`/${tab}` as '/wallet'|'/activity'|'/profile');
 return <SafeAreaView style={s.safe}>
   <Animated.View pointerEvents={menuOpen?'none':'auto'} style={[s.main,homeStyle]}>
     <HomeHeader onMenu={()=>{setMenuOpen(true);drawerProgress.value=withSpring(1,{damping:22,stiffness:150})}} onAdd={()=>router.push('/load')}/>
     <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
       <TouchableOpacity style={s.greeting} activeOpacity={.75} onPress={()=>go('profile')}>
         <View style={s.avatar}><Text style={s.avatarLetter}>{account?.fullName.charAt(0).toLocaleUpperCase()||'A'}</Text></View>
         <View><Text style={s.greetSmall}>Olá,</Text><Text style={s.greetName}>{account?.fullName.split(' ')[0]||'Passageiro'}</Text></View>
       </TouchableOpacity>
       <WalletCard/>
       {nextReservation&&<TouchableOpacity style={s.nextTrip} activeOpacity={.82} onPress={()=>router.push('/ticket')}><View style={s.nextTripIcon}><TicketCheck size={17} color={colors.primary}/></View><View style={{flex:1}}><Text style={s.nextTripTitle}>Próxima viagem · demonstração</Text><Text style={s.nextTripRoute}>{nextReservation.origin} → {nextReservation.destination}</Text><Text style={s.nextTripMeta}>{nextReservation.date} · {nextReservation.departure} · Lugar {nextReservation.seats.join(', ')}</Text></View><ChevronRight size={17} color={colors.primary}/></TouchableOpacity>}
       <TouchableOpacity style={s.travelQuick} activeOpacity={.82} onPress={()=>go('activity')}><View style={s.travelIcon}><BusFront size={18} color={colors.primary}/></View><View style={{flex:1}}><Text style={s.travelTitle}>Pesquisar transporte</Text><Text style={s.travelSubtitle}>Rotas dentro de Luanda</Text></View><ChevronRight size={17} color={colors.primary}/></TouchableOpacity>
       <TouchableOpacity style={s.topUp} activeOpacity={.8} onPress={()=>router.push('/load')}><View style={s.topUpIcon}><ArrowDownToLine size={16} color={colors.primary}/></View><Text style={s.topUpText}>Carregar carteira</Text></TouchableOpacity>
       <RecentTransactions onViewAll={()=>go('activity')} onSelect={(tx:Tx)=>Alert.alert(tx.name,`${tx.time} · ${tx.category}\n${tx.amount}\n\nMovimento demonstrativo.`)}/>
     </ScrollView>
     <BottomNavigation selected="home" onSelect={go}/>
   </Animated.View>
   {menuOpen&&<><Animated.View pointerEvents="none" style={[s.overlay,overlayStyle]}/><Pressable accessibilityLabel="Fechar menu" style={s.overlayPress} onPress={closeDrawer}/></>}
   <SideDrawer progress={drawerProgress} selected="home" onSelect={tab=>{closeDrawer();setTimeout(()=>go(tab),240)}} onAction={action=>{closeDrawer();if(action==='logout')setLogoutConfirm(true);else Alert.alert(action==='settings'?'Definições':'Ajuda e suporte','Esta opção estará disponível numa próxima etapa.')}}/>
   <Modal visible={logoutConfirm} transparent animationType="fade" onRequestClose={()=>setLogoutConfirm(false)}>
     <View style={s.modalBackdrop}><View style={s.confirmCard}><Text style={s.confirmTitle}>Tens a certeza?</Text><Text style={s.confirmMessage}>Queres terminar a sessão agora?</Text><View style={s.confirmActions}><TouchableOpacity style={s.cancelButton} onPress={()=>setLogoutConfirm(false)}><Text style={s.cancelText}>Cancelar</Text></TouchableOpacity><TouchableOpacity style={s.logoutButton} onPress={()=>{setLogoutConfirm(false);router.replace('/')}}><Text style={s.logoutText}>Sim, terminar</Text></TouchableOpacity></View></View></View>
   </Modal>
 </SafeAreaView>;
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:colors.background},main:{flex:1,overflow:'hidden'},scroll:{paddingTop:4,paddingBottom:5},greeting:{flexDirection:'row',alignItems:'center',gap:10,marginHorizontal:22,marginTop:4,marginBottom:3},avatar:{width:36,height:36,borderRadius:18,alignItems:'center',justifyContent:'center',backgroundColor:'#E8E0FF',borderWidth:1,borderColor:'#D9CCFF'},avatarLetter:{fontSize:14,fontWeight:'800',color:colors.primaryDark},greetSmall:{fontSize:10,color:colors.muted,lineHeight:13},greetName:{fontSize:13,fontWeight:'700',color:colors.text},nextTrip:{marginHorizontal:20,marginBottom:12,padding:12,borderRadius:16,backgroundColor:'#F0EBFF',borderWidth:1,borderColor:'#E5DFFF',flexDirection:'row',alignItems:'center',gap:10},nextTripIcon:{width:36,height:36,borderRadius:12,backgroundColor:colors.surface,alignItems:'center',justifyContent:'center'},nextTripTitle:{fontSize:10,fontWeight:'800',color:colors.primary},nextTripRoute:{fontSize:12,fontWeight:'800',color:colors.text,marginTop:3},nextTripMeta:{fontSize:9,color:colors.muted,marginTop:3},travelQuick:{marginHorizontal:20,marginBottom:12,padding:12,borderRadius:16,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,flexDirection:'row',alignItems:'center',gap:10},travelIcon:{width:38,height:38,borderRadius:13,backgroundColor:'#F0EBFF',alignItems:'center',justifyContent:'center'},travelTitle:{fontSize:12,fontWeight:'800',color:colors.text},travelSubtitle:{fontSize:10,color:colors.muted,marginTop:3},topUp:{alignSelf:'center',marginTop:-3,marginBottom:8,flexDirection:'row',alignItems:'center',gap:7,paddingVertical:7,paddingHorizontal:12,borderRadius:15,backgroundColor:'#F0EBFF'},topUpIcon:{width:24,height:24,borderRadius:9,alignItems:'center',justifyContent:'center',backgroundColor:colors.surface},topUpText:{fontSize:11,fontWeight:'700',color:colors.primary},overlay:{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'#16121F',zIndex:5},overlayPress:{position:'absolute',top:0,left:0,right:0,bottom:0,zIndex:6},modalBackdrop:{flex:1,backgroundColor:'rgba(24,20,35,.48)',justifyContent:'center',alignItems:'center',padding:24},confirmCard:{width:'100%',maxWidth:360,backgroundColor:colors.surface,borderRadius:22,padding:22,borderWidth:1,borderColor:colors.border},confirmTitle:{fontSize:18,fontWeight:'800',color:colors.text},confirmMessage:{fontSize:13,lineHeight:19,color:colors.muted,marginTop:8},confirmActions:{flexDirection:'row',gap:10,marginTop:22},cancelButton:{flex:1,height:46,borderRadius:13,alignItems:'center',justifyContent:'center',backgroundColor:colors.input},cancelText:{fontSize:12,fontWeight:'700',color:colors.text},logoutButton:{flex:1,height:46,borderRadius:13,alignItems:'center',justifyContent:'center',backgroundColor:colors.primary},logoutText:{fontSize:12,fontWeight:'800',color:'white'}});
