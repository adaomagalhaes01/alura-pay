import { BusFront, Bookmark, ChevronRight, CircleArrowDown } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors } from '../../../theme/colors';

type Tx={id:string;name:string;time:string;category:string;amount:string;incoming?:boolean;icon:'bus'|'load'|'reserve'};
const data:Record<string,Tx[]>={Hoje:[
  {id:'1',name:'Pagamento de viagem',time:'09:30',category:'Transporte',amount:'− 2.500 Kz',icon:'bus'},
  {id:'2',name:'Carregamento da carteira',time:'08:15',category:'Carregamento',amount:'+ 10.000 Kz',incoming:true,icon:'load'},
],Ontem:[{id:'3',name:'Reserva de transporte',time:'17:45',category:'Reserva',amount:'− 3.000 Kz',icon:'reserve'}]};
const icons={bus:BusFront,load:CircleArrowDown,reserve:Bookmark};
export function RecentTransactions({onViewAll,onSelect}:{onViewAll:()=>void;onSelect:(tx:Tx)=>void}){
 return <View style={s.section}>
   <View style={s.sectionHeader}><Text style={s.title}>Movimentos recentes</Text><TouchableOpacity onPress={onViewAll}><Text style={s.link}>Ver todos</Text></TouchableOpacity></View>
   <Text style={s.demo}>Dados demonstrativos</Text>
   {Object.entries(data).map(([date,items],group)=> <Animated.View key={date} entering={FadeInDown.delay(group*90).duration(400)} style={s.group}>
     <Text style={s.date}>{date}</Text><View style={s.list}>{items.map((tx,index)=>{const Icon=icons[tx.icon];return <TouchableOpacity key={tx.id} activeOpacity={.75} onPress={()=>onSelect(tx)} style={[s.item,index>0&&s.divider]}>
       <View style={[s.icon,tx.incoming&&s.iconIncoming]}><Icon size={18} color={tx.incoming?colors.success:colors.primary}/></View>
       <View style={s.details}><Text numberOfLines={1} style={s.name}>{tx.name}</Text><Text style={s.meta}>{date} · {tx.time}  <Text style={s.dot}>•</Text>  {tx.category}</Text></View>
       <View style={s.right}><Text style={[s.amount,tx.incoming?s.positive:s.negative]}>{tx.amount}</Text><ChevronRight size={15} color="#B9B5C2"/></View>
     </TouchableOpacity>})}</View>
   </Animated.View>)}
 </View>;
}
export type {Tx};
const s=StyleSheet.create({section:{marginHorizontal:20,marginTop:11,marginBottom:14},sectionHeader:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},title:{fontSize:17,fontWeight:'800',color:colors.text,letterSpacing:-.35},link:{fontSize:12,fontWeight:'700',color:colors.primary},demo:{fontSize:10,color:colors.muted,marginTop:3,marginBottom:5},group:{marginTop:9},date:{fontSize:12,fontWeight:'700',color:colors.muted,marginBottom:7},list:{backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:19,paddingHorizontal:13,overflow:'hidden'},item:{minHeight:69,flexDirection:'row',alignItems:'center',gap:10,paddingVertical:9},divider:{borderTopWidth:1,borderTopColor:'#F0EEF4'},icon:{width:38,height:38,borderRadius:14,alignItems:'center',justifyContent:'center',backgroundColor:'#F0EBFF'},iconIncoming:{backgroundColor:'#EAF7F0'},details:{flex:1,minWidth:0},name:{fontSize:12,fontWeight:'700',color:colors.text},meta:{fontSize:10,color:colors.muted,marginTop:5},dot:{color:'#C6C2D0'},right:{alignItems:'flex-end',gap:3},amount:{fontSize:11,fontWeight:'800'},positive:{color:colors.success},negative:{color:'#CE7378'}});
