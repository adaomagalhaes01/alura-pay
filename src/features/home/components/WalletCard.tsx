import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Eye, EyeOff, Radio } from 'lucide-react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../../theme/colors';
import { localStore } from '../../../services/localStore';

export function WalletCard(){
  const [shown,setShown]=useState(true);
  const demoBalance=localStore.getDemoBalance();
  return <Animated.View entering={FadeInDown.duration(650)} style={s.stage}>
    <Animated.View entering={FadeInDown.delay(100).duration(600)} style={[s.bankCard,s.cardOne]}>
      <LinearGradient colors={['#A58BEF','#7656D6','#6040BD']} start={{x:0,y:0}} end={{x:1,y:1}} style={s.cardFill}>
        <View style={s.cardLine}/><View style={s.chip}/><Text style={s.cardDigits}>••••  ••••  ••••  2048</Text>
      </LinearGradient>
    </Animated.View>
    <Animated.View entering={FadeInDown.delay(180).duration(600)} style={[s.bankCard,s.cardTwo]}>
      <LinearGradient colors={['#3C75BC','#23579B','#163E77']} start={{x:0,y:0}} end={{x:1,y:1}} style={s.cardFill}>
        <View style={s.blueMark}/><Text style={s.smallCardLabel}>ALURA PAY</Text><View style={s.chip}/>
      </LinearGradient>
    </Animated.View>
    <Animated.View entering={FadeInDown.delay(250).duration(600)} style={[s.bankCard,s.cardThree]}>
      <LinearGradient colors={['#D9E9FF','#F8FAFF','#B8D4F5']} start={{x:0,y:0}} end={{x:1,y:1}} style={s.cardFill}>
        <View style={s.lightCardLine}/><Text style={s.lightCardLabel}>Carteira Digital</Text><View style={s.lightChip}/>
      </LinearGradient>
    </Animated.View>
    <View style={s.leatherShell}>
      <LinearGradient colors={['#5C3827','#392319','#26160F','#4A2D20']} locations={[0,.25,.76,1]} start={{x:0,y:0}} end={{x:1,y:1}} style={s.leather}>
        <View style={s.stitchOuter}/><View style={s.stitchInner}/>
        <View style={s.leatherHighlight}/><View style={s.brandLine}>
          <View><Text style={s.brand}>ALURA <Text style={s.brandPay}>Pay</Text></Text><Text style={s.digital}>Carteira Digital</Text></View>
          <Radio size={23} color="#D9B99B" strokeWidth={1.8}/>
        </View>
        <View style={s.balanceRow}>
          <View><Text style={s.balanceLabel}>{demoBalance===null?'Saldo · integração pendente':'Saldo demonstrativo'}</Text><Animated.Text key={`${shown}-${demoBalance}`} entering={FadeIn.duration(180)} style={s.balance}>{shown?(demoBalance===null?'Indisponível':`${demoBalance.toLocaleString('pt-AO')},00 Kz`):'•••••• Kz'}</Animated.Text></View>
          <TouchableOpacity onPress={()=>setShown(v=>!v)} accessibilityLabel={shown?'Ocultar saldo':'Mostrar saldo'} style={s.eye}>
            {shown?<Eye size={19} color="white"/>:<EyeOff size={19} color="white"/>}
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  </Animated.View>;
}

const s=StyleSheet.create({
  stage:{height:247,marginHorizontal:20,marginTop:8,marginBottom:13,position:'relative'},
  bankCard:{height:133,width:'84%',position:'absolute',alignSelf:'center',borderRadius:18,overflow:'hidden',shadowColor:'#201338',shadowOffset:{width:0,height:8},shadowOpacity:.22,shadowRadius:10,elevation:8},
  cardOne:{top:0,transform:[{rotate:'-2deg'}]},cardTwo:{top:20,width:'91%',transform:[{rotate:'1.2deg'}]},cardThree:{top:37,width:'87%',height:124,transform:[{rotate:'-.3deg'}]},cardFill:{flex:1,padding:16,justifyContent:'space-between'},
  cardLine:{position:'absolute',right:-30,top:-47,width:180,height:180,borderRadius:100,borderWidth:1,borderColor:'rgba(255,255,255,.2)'},chip:{width:31,height:24,borderRadius:6,backgroundColor:'rgba(244,223,177,.8)',borderWidth:1,borderColor:'rgba(255,255,255,.35)'},cardDigits:{fontSize:10,color:'rgba(255,255,255,.72)',letterSpacing:1.4},blueMark:{position:'absolute',right:-35,bottom:-65,width:175,height:175,borderWidth:1,borderColor:'rgba(255,255,255,.14)',borderRadius:90},smallCardLabel:{color:'rgba(255,255,255,.82)',fontSize:9,fontWeight:'800',letterSpacing:1.6},lightCardLine:{position:'absolute',right:-20,top:-40,width:125,height:125,borderRadius:70,borderWidth:1,borderColor:'rgba(70,117,186,.2)'},lightCardLabel:{fontSize:10,fontWeight:'700',color:'#52698D'},lightChip:{width:25,height:19,borderRadius:5,backgroundColor:'#E8CB91',borderWidth:1,borderColor:'#FFF0CE'},
  leatherShell:{position:'absolute',left:0,right:0,top:55,height:186,borderRadius:25,shadowColor:'#22150F',shadowOffset:{width:0,height:12},shadowOpacity:.3,shadowRadius:15,elevation:11},leather:{flex:1,borderRadius:25,paddingHorizontal:22,paddingTop:25,paddingBottom:21,justifyContent:'space-between',overflow:'hidden',borderWidth:1,borderColor:'#875A40'},
  stitchOuter:{...StyleSheet.absoluteFill,borderRadius:23,borderWidth:1,borderColor:'rgba(225,192,159,.65)',borderStyle:'dashed',margin:5},stitchInner:{...StyleSheet.absoluteFill,borderRadius:19,borderWidth:1,borderColor:'rgba(25,12,7,.22)',margin:11},leatherHighlight:{position:'absolute',top:0,left:15,right:15,height:1,backgroundColor:'rgba(255,232,210,.32)'},brandLine:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},brand:{fontSize:16,color:'#FFF8F1',fontWeight:'800',letterSpacing:.3},brandPay:{color:'#C2A4FF'},digital:{color:'#D9C2AE',fontSize:10,marginTop:3,letterSpacing:.5},balanceRow:{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between'},balanceLabel:{color:'#E5D2C2',fontSize:11,marginBottom:6},balance:{fontSize:23,fontWeight:'800',letterSpacing:-.6,color:'#FFFFFF'},eye:{width:38,height:38,borderRadius:19,backgroundColor:'rgba(255,255,255,.15)',alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'rgba(255,255,255,.18)'}
});
