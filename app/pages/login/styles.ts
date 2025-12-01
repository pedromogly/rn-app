import { themes } from "@/app/global/themes";
import { Dimensions, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#2f2f2fff',
  },
  boxTop: {
    height: Dimensions.get('window').height/3,
    //backgroundColor: 'lightblue',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxMiddle: {
    height: Dimensions.get('window').height/4,
    //backgroundColor: 'lightgreen',
    width: '100%',
    paddingHorizontal: 30,
  },
  boxBottom: {
    height: Dimensions.get('window').height/6,
    width: '100%',
    //backgroundColor: 'lightgray',
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 30,
  },
  inputText: {
    width: '100%',
    fontSize: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  buttonStyle: {
    backgroundColor: themes.colors.primary,
    height: 50,
    width: '100%',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexLine: {
    flexDirection: 'row',
  },
  iconStyle: {
    position: 'absolute',
    right: 20,
    top: 15,
    color: themes.colors.primary,
  }
});