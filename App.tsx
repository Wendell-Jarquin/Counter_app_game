import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FAB from './components/FAB';

export default function App() {
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);

  const handleTeamAIncrement = () => setTeamAScore((prevScore) => prevScore + 1);
  const handleTeamBIncrement = () => setTeamBScore((prevScore) => prevScore + 1);

  const handleTeamADecrement = () => {
    if (teamAScore > 0) {
      setTeamAScore((prevScore) => prevScore - 1);
    }
  };

  const handleTeamBDecrement = () => {
    if (teamBScore > 0) {
      setTeamBScore((prevScore) => prevScore - 1);
    }
  };

  const handleReset = () => {
    setTeamAScore(0);
    setTeamBScore(0);
  };

  const getScoreColor = (currentScore: number, rivalScore: number) => {
    if (currentScore > rivalScore) {
      return '#2E7D32';
    }

    if (currentScore < rivalScore) {
      return '#C62828';
    }

    return '#37474F';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Marcador del Partido</Text>

      <View style={styles.scoreBoardRow}>
        <View style={styles.teamCard}>
          <Text style={styles.teamName}>Equipo A</Text>
          <Text style={[styles.scoreNumber, { color: getScoreColor(teamAScore, teamBScore) }]}>
            {teamAScore}
          </Text>

          <View style={styles.buttonRow}>
            <FAB
              label="-1"
              onPress={handleTeamADecrement}
              backgroundColor="#E53935"
              disabled={teamAScore === 0}
              style={styles.teamActionButton}
            />
            <FAB
              label="+1"
              onPress={handleTeamAIncrement}
              backgroundColor="#2E7D32"
              style={styles.teamActionButton}
            />
          </View>
        </View>

        <View style={styles.teamCard}>
          <Text style={styles.teamName}>Equipo B</Text>
          <Text style={[styles.scoreNumber, { color: getScoreColor(teamBScore, teamAScore) }]}>
            {teamBScore}
          </Text>

          <View style={styles.buttonRow}>
            <FAB
              label="-1"
              onPress={handleTeamBDecrement}
              backgroundColor="#E53935"
              disabled={teamBScore === 0}
              style={styles.teamActionButton}
            />
            <FAB
              label="+1"
              onPress={handleTeamBIncrement}
              backgroundColor="#2E7D32"
              style={styles.teamActionButton}
            />
          </View>
        </View>
      </View>

      <FAB
        label="Reset global"
        onPress={handleReset}
        backgroundColor="#1565C0"
        style={styles.resetButton}
        textStyle={styles.resetButtonText}
      />

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#102A43',
    textAlign: 'center',
    marginBottom: 24,
  },

  scoreBoardRow: {
    flexDirection: 'row',
    gap: 12,
  },

  teamCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },

  teamName: {
    fontSize: 21,
    fontWeight: '700',
    color: '#334E68',
    marginBottom: 6,
  },

  scoreNumber: {
    fontSize: 70,
    fontWeight: '800',
    marginBottom: 14,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },

  teamActionButton: {
    flex: 1,
  },

  resetButton: {
    marginTop: 22,
    alignSelf: 'stretch',
  },

  resetButtonText: {
    fontSize: 20,
  },


});
