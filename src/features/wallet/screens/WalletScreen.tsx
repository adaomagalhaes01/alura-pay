import { Text, View } from 'react-native';
import { SecondaryTabScreen, secondaryStyles } from '../../home/screens/SecondaryTabScreen';
import { WalletCard } from '../../home/components/WalletCard';
import { colors } from '../../../theme/colors';
export default function WalletScreen(){return <SecondaryTabScreen title="Carteira" selected="wallet"><WalletCard/><View style={{marginHorizontal:20,marginTop:10}}><Text style={{fontSize:10,color:colors.muted,marginBottom:8}}>DADOS DEMONSTRATIVOS</Text><Text style={secondaryStyles.intro}>O saldo apresentado é apenas ilustrativo. As operações de carteira serão disponibilizadas numa próxima etapa.</Text></View></SecondaryTabScreen>}
