import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 52,
    paddingBottom: 52,
    paddingLeft: 54,
    paddingRight: 54,
    fontFamily: "Helvetica",
    color: "#24231F",
    fontSize: 10,
    backgroundColor: "#FFFEF9",
  },

  header: {
    marginBottom: 32,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#EAE8E0",
  },

  name: {
    fontSize: 25,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.2,
    color: "#24231F",
    marginBottom: 8,
  },

  role: {
    fontSize: 10,
    color: "#777970",
    letterSpacing: 0.4,
  },

  address: {
    marginBottom: 26,
    lineHeight: 1.6,
    color: "#62645D",
  },

  company: {
    fontFamily: "Helvetica-Bold",
    color: "#24231F",
    marginTop: 3,
  },

  greeting: {
    marginBottom: 14,
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    color: "#24231F",
  },

  paragraph: {
    fontSize: 10,
    lineHeight: 1.65,
    marginBottom: 12,
    textAlign: "left",
    color: "#3B3A34",
  },

  signature: {
    marginTop: 20,
    color: "#62645D",
    lineHeight: 1.5,
  },

  signatureName: {
    marginTop: 7,
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    color: "#24231F",
  },

  topRule: {
    position: "absolute",
    top: 30,
    left: 54,
    width: 34,
    height: 2,
    backgroundColor: "#A5A196",
  },

  bottomLabel: {
    position: "absolute",
    bottom: 28,
    left: 54,
    fontSize: 8,
    letterSpacing: 1.2,
    color: "#A5A196",
  },
});

const toTitleCase = value =>
  String(value || "")
    .split(" ")
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

const getParagraphStyle = length => {
  if (length > 2200) {
    return {
      ...styles.paragraph,
      fontSize: 8.5,
      lineHeight: 1.4,
      marginBottom: 8,
    };
  }

  if (length > 1800) {
    return {
      ...styles.paragraph,
      fontSize: 9,
      lineHeight: 1.5,
      marginBottom: 9,
    };
  }

  return styles.paragraph;
};

const Classic = ({ data }) => {
  const name = toTitleCase(data?.name);
  const company = toTitleCase(data?.company);
  const jobRole = toTitleCase(data?.jobRole);

  const body = String(data?.body || "");

  const paragraphs = body
    .split(/\n+/)
    .map(paragraph => paragraph.trim())
    .filter(Boolean);

  const paragraphStyle = getParagraphStyle(body.length);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Minimal editorial accent */}
        <View style={styles.topRule} />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{jobRole}</Text>
        </View>

        {/* Recipient */}
        <View style={styles.address}>
          <Text>Hiring Manager</Text>
          <Text style={styles.company}>{company}</Text>
        </View>

        {/* Greeting */}
        <Text style={styles.greeting}>Dear Hiring Manager,</Text>

        {/* Letter body */}
        {paragraphs.map((paragraph, index) => (
          <Text key={index} style={paragraphStyle}>
            {paragraph}
          </Text>
        ))}

        {/* Signature */}
        <View style={styles.signature}>
          <Text>Sincerely,</Text>
          <Text style={styles.signatureName}>{name}</Text>
        </View>

        {/* Subtle footer */}
        <Text style={styles.bottomLabel}>COVER LETTER</Text>
      </Page>
    </Document>
  );
};

export default Classic;
