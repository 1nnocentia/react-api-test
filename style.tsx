import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    flex: 1,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  reloadButtonContainer: {
    // flex: 1,
    alignItems: "flex-end",
    marginLeft: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2a623d",
  },
  bodyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    color: "gray",
    textAlign: "center",
    marginTop: 12,
  },
  buttonStyle: {
    backgroundColor: "#2a623d",
    padding: 12,
    borderRadius: 5,
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
  },
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 8,
    borderRadius: 8,
  },
  cardTextContainer: {
    flexDirection: "row",
  },
  cardTextHeader: {
    fontSize: 18,
    fontWeight: "bold",
  },
  cardText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardValueText: {
    fontSize: 16,
  },
  filterButton: {
    // backgroundColor: "#007AFF",
  },
});

export default styles;
