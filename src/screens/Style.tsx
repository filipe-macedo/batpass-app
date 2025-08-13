import {StyleSheet} from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F2F2F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoContainer:{
    flexDirection:'column',
    justifyContent:'center',
    alignSelf:'center',
    marginBottom: 60 ,
    paddingTop: 20 ,
    paddingBottom: 10
  },

  inputContainer:{
    width:'60%',
    flexDirection:'column',
    alignItems:'center',
    
  }
});

export default styles