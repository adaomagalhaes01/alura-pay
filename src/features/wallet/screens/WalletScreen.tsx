import { Alert, Text, View } from 'react-native';
import { SecondaryTabScreen, secondaryStyles } from '../../home/screens/SecondaryTabScreen';
import { WalletCard } from '../../home/components/WalletCard';
import { RecentTransactions, Tx } from '../../home/components/RecentTransactions';
import { colors } from '../../../theme/colors';
export default function WalletScreen(){return <SecondaryTabScreen title="Carteira" selected="wallet"><WalletCard/><View style={{marginHorizontal:20,marginTop:10}}><Text style={{fontSize:10,color:colors.muted,marginBottom:8}}>MODO DE DEMONSTRAÇÃO</Text><Text style={secondaryStyles.intro}>O saldo e os movimentos de exemplo não representam operações financeiras reais. Carregamentos e pagamentos aguardam integração com um prestador autorizado.</Text></View><RecentTransactions onViewAll={()=>{}} onSelect={(tx:Tx)=>Alert.alert(tx.name,`${tx.time} · ${tx.category}\n${tx.amount}\n${tx.route}`)}/></SecondaryTabScreen>}
