import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  SafeAreaView, 
  FlatList, 
  StatusBar, 
  Dimensions 
} from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; // Optional: Remove if not using Expo

// --- THEME & STYLING CONSTANTS (Based on "Opal" Reference) ---
const COLORS = {
  background: '#050511', // Deep dark blue/black
  surface: '#121225',
  surfaceHighlight: '#1F1F35',
  primary: '#6E56CF', // Purple
  accent: '#00F0FF',  // Cyan/Neon Blue
  text: '#FFFFFF',
  textDim: '#8F8F9F',
  success: '#4CAF50',
  danger: '#FF453A',
  glass: 'rgba(255, 255, 255, 0.08)',
  glassBorder: 'rgba(255, 255, 255, 0.15)',
};

const SCREEN_WIDTH = Dimensions.get('window').width;

// --- MOCK DATA ---
const MOCK_PLAYERS = [
  {
    id: '1',
    name: 'Jackson Holliday',
    position: 'SS',
    height: '6\'1"',
    weight: '185 lbs',
    school: 'Stillwater HS',
    trackman: { exitVelo: '105 mph', throwingVelo: '92 mph' },
    image: 'https://images.unsplash.com/photo-1599587137356-94b6387a6c0c?auto=format&fit=crop&q=80',
    verified: true,
  },
  {
    id: '2',
    name: 'Druw Jones',
    position: 'OF',
    height: '6\'4"',
    weight: '180 lbs',
    school: 'Wesleyan HS',
    trackman: { exitVelo: '102 mph', sixty: '6.3s' },
    image: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&q=80',
    verified: true,
  }
];

const MOCK_COMMITMENTS = [
  { id: '1', player: 'Alex Rodriguez', college: 'Vanderbilt', date: '2h ago' },
  { id: '2', player: 'Mike Trout', college: 'LSU', date: '5h ago' },
  { id: '3', player: 'Bryce Harper', college: 'Florida', date: '1d ago' },
];

const MOCK_CHATS = [
  { id: '1', name: 'Coach Johnson (UCLA)', lastMsg: 'Are you available for a visit?', active: true },
  { id: '2', name: 'Coach Smith (Texas)', lastMsg: 'Great swing mechanics.', active: false },
];

// --- SHARED COMPONENTS ---

const Header = ({ title, subtitle }) => (
  <View style={styles.headerContainer}>
    <Text style={styles.headerTitle}>{title}</Text>
    {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
  </View>
);

const GlassButton = ({ title, onPress, accent = false, icon }) => (
  <TouchableOpacity 
    style={[styles.glassButton, accent && styles.accentButton]} 
    onPress={onPress}
  >
    {icon && <Ionicons name={icon} size={20} color={COLORS.text} style={{marginRight: 8}} />}
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

const SectionTitle = ({ title }) => (
  <Text style={styles.sectionTitle}>{title}</Text>
);

// --- PLAYER SCREENS ---

const PlayerProfileScreen = () => {
  const [budget, setBudget] = useState('');
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header title="My Profile" subtitle="Build your recruitment card" />
        
        <View style={styles.card}>
          <View style={styles.uploadArea}>
            <View style={styles.uploadIconCircle}>
              <Ionicons name="videocam" size={32} color={COLORS.accent} />
            </View>
            <Text style={styles.cardTitle}>Upload Highlight Reel</Text>
            <Text style={styles.cardSubtitle}>Video must contain verifiable metrics overlay.</Text>
            <GlassButton title="Select Video" icon="cloud-upload-outline" />
          </View>
        </View>

        <SectionTitle title="Trackman Data" />
        <View style={styles.inputGroup}>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Exit Velo (mph)</Text>
            <TextInput style={styles.input} placeholder="0.0" placeholderTextColor={COLORS.textDim} keyboardType="numeric" />
          </View>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Throwing (mph)</Text>
            <TextInput style={styles.input} placeholder="0.0" placeholderTextColor={COLORS.textDim} keyboardType="numeric" />
          </View>
        </View>

        <SectionTitle title="Preferences" />
        <View style={styles.inputGroupFull}>
            <Text style={styles.label}>Top Choice Colleges</Text>
            <TextInput style={styles.input} placeholder="e.g. UNC, Duke, Virginia" placeholderTextColor={COLORS.textDim} />
        </View>

        <View style={styles.inputGroupFull}>
            <Text style={styles.label}>Distance Preference</Text>
            <View style={styles.row}>
              <TouchableOpacity style={[styles.pill, styles.pillActive]}><Text style={styles.pillText}>Close to Home</Text></TouchableOpacity>
              <TouchableOpacity style={styles.pill}><Text style={styles.pillTextDim}>Anywhere</Text></TouchableOpacity>
            </View>
        </View>

        <View style={styles.inputGroupFull}>
            <Text style={styles.label}>Tuition Budget (Annual)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="$0 - $50,000" 
              placeholderTextColor={COLORS.textDim}
              value={budget}
              onChangeText={setBudget}
            />
        </View>

        <View style={{height: 100}} />
      </ScrollView>
    </SafeAreaView>
  );
};

// --- COACH SCREENS ---

const CoachSwipeScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipe = (direction) => {
    // Logic for matching would go here
    if (currentIndex < MOCK_PLAYERS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      alert("No more players in your criteria!");
    }
  };

  const currentPlayer = MOCK_PLAYERS[currentIndex];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Recruit" subtitle="Swipe to build your roster" />
      
      <View style={styles.swipeContainer}>
        <View style={styles.playerCard}>
          <Image source={{ uri: currentPlayer.image }} style={styles.playerImage} />
          <View style={styles.gradientOverlay} />
          
          <View style={styles.playerInfo}>
            <View style={styles.verifiedBadge}>
               <Ionicons name="checkmark-circle" size={16} color={COLORS.accent} />
               <Text style={styles.verifiedText}>Verified Data</Text>
            </View>
            <Text style={styles.playerName}>{currentPlayer.name}</Text>
            <Text style={styles.playerDetails}>{currentPlayer.position} • {currentPlayer.school}</Text>
            
            <View style={styles.statRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>HEIGHT</Text>
                <Text style={styles.statValue}>{currentPlayer.height}</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>EXIT VELO</Text>
                <Text style={styles.statValue}>{currentPlayer.trackman.exitVelo}</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>WEIGHT</Text>
                <Text style={styles.statValue}>{currentPlayer.weight}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.actionBtn, styles.btnDislike]} onPress={() => handleSwipe('left')}>
            <Ionicons name="close" size={40} color={COLORS.danger} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.btnLike]} onPress={() => handleSwipe('right')}>
            <Ionicons name="heart" size={40} color={COLORS.success} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const MessagingScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Messages" subtitle="Connect with recruits" />
      <FlatList 
        data={MOCK_CHATS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chatItem}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={{flex: 1}}>
              <Text style={styles.chatName}>{item.name}</Text>
              <Text style={styles.chatMsg}>{item.lastMsg}</Text>
            </View>
            {!item.active ? (
               <View style={styles.endContactBadge}>
                 <Text style={styles.endContactText}>Ended</Text>
               </View>
            ) : (
              <Ionicons name="chevron-forward" size={20} color={COLORS.textDim} />
            )}
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

// --- SHARED: RECENT COMMITMENTS ---

const FeedScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Commitments" subtitle="Recent activity" />
      <FlatList 
        data={MOCK_COMMITMENTS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.feedItem}>
            <View style={styles.feedIcon}>
              <Ionicons name="trophy" size={20} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.feedText}>
                <Text style={{fontWeight: 'bold', color: COLORS.accent}}>{item.player} </Text> 
                committed to 
                <Text style={{fontWeight: 'bold', color: COLORS.text}}> {item.college}</Text>
              </Text>
              <Text style={styles.feedTime}>{item.date}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

// --- NAVIGATION CONFIG ---

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const PlayerTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: COLORS.accent,
      tabBarInactiveTintColor: COLORS.textDim,
      tabBarShowLabel: false,
    }}
  >
    <Tab.Screen name="Profile" component={PlayerProfileScreen} options={{
      tabBarIcon: ({color}) => <Ionicons name="person" size={24} color={color} />
    }}/>
    <Tab.Screen name="Feed" component={FeedScreen} options={{
      tabBarIcon: ({color}) => <Ionicons name="newspaper" size={24} color={color} />
    }}/>
  </Tab.Navigator>
);

const CoachTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: COLORS.accent,
      tabBarInactiveTintColor: COLORS.textDim,
      tabBarShowLabel: false,
    }}
  >
    <Tab.Screen name="Swipe" component={CoachSwipeScreen} options={{
      tabBarIcon: ({color}) => <MaterialCommunityIcons name="cards" size={26} color={color} />
    }}/>
    <Tab.Screen name="Messages" component={MessagingScreen} options={{
      tabBarIcon: ({color}) => <Ionicons name="chatbubbles" size={24} color={color} />
    }}/>
    <Tab.Screen name="Feed" component={FeedScreen} options={{
      tabBarIcon: ({color}) => <Ionicons name="newspaper" size={24} color={color} />
    }}/>
  </Tab.Navigator>
);

// Entrance Screen to choose role for the demo
const WelcomeScreen = ({ navigation }) => (
  <SafeAreaView style={[styles.container, {justifyContent: 'center', alignItems: 'center'}]}>
    <View style={styles.logoContainer}>
      <View style={styles.glow} />
      <Text style={styles.logoText}>SCOUT</Text>
    </View>
    <Text style={styles.headerSubtitle}>The future of recruitment.</Text>
    
    <View style={{width: '80%', marginTop: 50}}>
      <GlassButton 
        title="I am a Player" 
        icon="baseball-outline"
        onPress={() => navigation.navigate('PlayerApp')} 
      />
      <View style={{height: 20}} />
      <GlassButton 
        title="I am a Coach" 
        icon="school-outline"
        accent={true}
        onPress={() => navigation.navigate('CoachApp')} 
      />
    </View>
  </SafeAreaView>
);

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="PlayerApp" component={PlayerTabs} />
        <Stack.Screen name="CoachApp" component={CoachTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- STYLES ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 20,
  },
  // Header
  headerContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.textDim,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 25,
    marginBottom: 15,
  },
  // Components
  glassButton: {
    backgroundColor: COLORS.glass,
    borderColor: COLORS.glassBorder,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  accentButton: {
    backgroundColor: 'rgba(110, 86, 207, 0.2)', // Primary color low opacity
    borderColor: COLORS.primary,
  },
  buttonText: {
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 16,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    marginBottom: 10,
  },
  // Upload Area
  uploadArea: {
    alignItems: 'center',
    padding: 20,
  },
  uploadIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0, 240, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 12,
    color: COLORS.textDim,
    marginBottom: 20,
  },
  // Forms
  inputGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputGroupFull: {
    marginBottom: 15,
  },
  halfInput: {
    width: '48%',
  },
  label: {
    color: COLORS.textDim,
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: COLORS.surfaceHighlight,
    borderRadius: 12,
    padding: 15,
    color: COLORS.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  pill: {
    backgroundColor: COLORS.surfaceHighlight,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 10,
  },
  pillActive: {
    backgroundColor: COLORS.primary,
  },
  pillText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  pillTextDim: {
    color: COLORS.textDim,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
  },
  // Swipe Card
  swipeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerCard: {
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_WIDTH * 1.3,
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    position: 'relative',
  },
  playerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)', // Simulating gradient from bottom
  },
  playerInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(5, 5, 17, 0.85)', // Glassy effect bottom
    borderTopWidth: 1,
    borderTopColor: COLORS.glassBorder,
  },
  playerName: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  playerDetails: {
    fontSize: 16,
    color: COLORS.textDim,
    marginBottom: 15,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    backgroundColor: 'rgba(0, 240, 255, 0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  verifiedText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: COLORS.surfaceHighlight,
    padding: 10,
    borderRadius: 10,
    width: '30%',
  },
  statLabel: {
    color: COLORS.textDim,
    fontSize: 10,
    fontWeight: 'bold',
  },
  statValue: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 20,
    width: '60%',
    justifyContent: 'space-between',
  },
  actionBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  btnLike: {
    borderColor: COLORS.success,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  btnDislike: {
    borderColor: COLORS.danger,
    backgroundColor: 'rgba(255, 69, 58, 0.1)',
  },
  // Chat
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.surfaceHighlight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  chatName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  chatMsg: {
    color: COLORS.textDim,
    fontSize: 14,
    marginTop: 4,
  },
  endContactBadge: {
    backgroundColor: COLORS.surfaceHighlight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  endContactText: {
    color: COLORS.danger,
    fontSize: 10,
    fontWeight: 'bold',
  },
  // Feed
  feedItem: {
    flexDirection: 'row',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassBorder,
    alignItems: 'flex-start',
  },
  feedIcon: {
    marginRight: 15,
    marginTop: 2,
  },
  feedText: {
    color: COLORS.textDim,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: '95%',
  },
  feedTime: {
    color: COLORS.primary,
    fontSize: 12,
    marginTop: 5,
  },
  // Navigation
  tabBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 0,
    elevation: 0,
    height: 85,
    paddingTop: 10,
  },
  // Welcome
  logoContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: 2,
  },
  glow: {
    position: 'absolute',
    width: 100,
    height: 100,
    backgroundColor: COLORS.primary,
    borderRadius: 50,
    opacity: 0.4,
    top: -20,
    filter: 'blur(30px)', // Web only, on native needs specific blur view or image
  },
});