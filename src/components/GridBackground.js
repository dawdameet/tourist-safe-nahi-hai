import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Defs, Pattern, Rect, Line } from 'react-native-svg';
import { Colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const GridBackground = ({ 
  children, 
  gridSize = 20, 
  gridColor = 'rgba(136, 136, 136, 0.08)', // Very faint grey based on theme tertiary color
  style = {} 
}) => {
  return (
    <View style={[styles.container, style]}>
      {/* SVG Grid Background */}
      <Svg 
        height="100%" 
        width="100%" 
        style={StyleSheet.absoluteFillObject}
      >
        <Defs>
          <Pattern
            id="grid"
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
          >
            {/* Vertical line */}
            <Line
              x1={gridSize}
              y1="0"
              x2={gridSize}
              y2={gridSize}
              stroke={gridColor}
              strokeWidth="0.5"
            />
            {/* Horizontal line */}
            <Line
              x1="0"
              y1={gridSize}
              x2={gridSize}
              y2={gridSize}
              stroke={gridColor}
              strokeWidth="0.5"
            />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#grid)" />
      </Svg>
      
      {/* Content overlay */}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary, // Pure black background
  },
});

export default GridBackground;
