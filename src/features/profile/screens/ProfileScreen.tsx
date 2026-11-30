import { Text, View } from 'react-native';
import { SecondaryTabScreen, secondaryStyles } from '../../home/screens/SecondaryTabScreen';
import { colors } from '../../../theme/colors';
export default function ProfileScreen(){return <SecondaryTabScreen title="Perfil" selected="profile"><View style={[secondaryStyles.profileCard,{marginHorizontal:20,marginTop:10}]}><View style={secondaryStyles.avatar}><Text style={secondaryStyles.avatarText}>A</Text></View><View><Text style={secondaryStyles.profileName}>Adão</Text><Text style={secondaryStyles.small}>Perfil pessoal</Text></View></View><Text style={[secondaryStyles.intro,{marginHorizontal:20,marginTop:16}]}>Os dados pessoais da conta ficam disponíveis nesta área.</Text></SecondaryTabScreen>}
