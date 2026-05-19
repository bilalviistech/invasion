import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Image,
  Platform,
  Animated,
} from 'react-native';

const {width, height} = Dimensions.get('window');

const InvasionUTVScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(-30)).current;
  const cardSlide = useRef(new Animated.Value(60)).current;
  const btnSlide = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.spring(titleSlide, {
          toValue: 0,
          tension: 65,
          friction: 10,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(cardSlide, {
        toValue: 0,
        tension: 55,
        friction: 9,
        useNativeDriver: true,
      }),
      Animated.spring(btnSlide, {
        toValue: 0,
        tension: 60,
        friction: 9,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={styles.bgFallback} />
      {/* Uncomment when image ready: */}
      <Image
        source={require('../assets/images/desert.jpg')}
        style={styles.bgImage}
        resizeMode="cover"
      />

      {/* ── Hand + Phone Image ── */}
      <Animated.View
        style={[
          styles.phoneWrapper,
          {opacity: fadeAnim, transform: [{translateY: cardSlide}]},
        ]}>
        <Image
          source={require('../assets/images/handPhone.png')}
          style={styles.handPhoneImg}
          resizeMode="contain"
        />
      </Animated.View>

      {/* ── Enter Event CTA ── */}
      <Animated.View
        style={[
          styles.ctaContainer,
          {opacity: fadeAnim, transform: [{translateY: btnSlide}]},
        ]}>
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.88}
          onPress={() => {
            /* Navigate to event screen */
          }}>
          <Text style={styles.ctaText}>Enter Event</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default InvasionUTVScreen;

// ─────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1008',
  },

  /* Background */
  bgFallback: {
    // ...StyleSheet.absoluteFillObject,
    backgroundColor: '#2a1a08', // fallback jab tak desert image na ho
  },
  bgImage: {
    // ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },

  /* Overlays to darken bg like design */
  overlayTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.38,
    backgroundColor: 'rgba(5, 5, 5, 0.40)',
  },
  overlayMid: {
    position: 'absolute',
    top: height * 0.30,
    left: 0,
    right: 0,
    height: height * 0.20,
    backgroundColor: 'rgba(10, 6, 0, 0.25)',
  },
  overlayBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.30,
    backgroundColor: 'rgba(0, 0, 0, 0.70)',
  },

  /* Status Bar */
  statusBarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop:
      Platform.OS === 'ios' ? 54 : (StatusBar.currentHeight ?? 24) + 6,
    paddingHorizontal: 22,
  },
  statusTime: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  statusRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  signalBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  signalBar: {
    width: 3,
    backgroundColor: '#fff',
    borderRadius: 1,
  },
  wifiIcon: {
    color: '#fff',
    fontSize: 12,
  },
  battery: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  batteryLevel: {
    width: 20,
    height: 11,
    backgroundColor: '#fff',
    borderRadius: 2.5,
  },
  batteryNub: {
    width: 2,
    height: 5,
    backgroundColor: '#fff',
    borderTopRightRadius: 1,
    borderBottomRightRadius: 1,
  },

  /* Title Block */
  titleBlock: {
    paddingHorizontal: 22,
    marginTop: 24,
  },
  title: {
    fontSize: 50,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
    lineHeight: 56,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 12,
  },
  divider: {
    height: 1.5,
    backgroundColor: 'rgba(255,255,255,0.38)',
    marginTop: 14,
    marginBottom: 16,
  },
  tagline: {
    fontSize: 16.5,
    color: 'rgba(255,255,255,0.88)',
    fontWeight: '400',
    letterSpacing: 0.15,
    lineHeight: 22,
  },

  /* Phone + Hand Image */
  phoneWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    // marginBottom: -10,
  },
  handPhoneImg: {
    width: width * 0.90,
    height: height * 0.54,
  },

  /* CTA */
  ctaContainer: {
    paddingHorizontal: 18,
    paddingBottom: Platform.OS === 'ios' ? 38 : 24,
    marginTop: 6,
  },
  ctaButton: {
    backgroundColor: '#28B5F5',
    borderRadius: 34,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1A9FE0',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.55,
    shadowRadius: 18,
    elevation: 14,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});