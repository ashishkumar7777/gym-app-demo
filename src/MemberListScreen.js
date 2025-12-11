import React, { useState, useEffect } from "react";

import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, ActivityIndicator, TextInput } from 'react-native';

import { db } from '../config/firebaseConfig';
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";

export default function MemberListScreen() {

  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState(0);

  const [users, setUsers] = useState([]);
  const usersCollectionRef = collection(db, "user");

   const getUsers = async () => {
        const data = await getDocs(usersCollectionRef);
        setUsers(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };

  const createUser = async () => {
    await addDoc(usersCollectionRef, { name: newName, age: Number(newAge) });
    getUsers();
  }

  const deleteUser = async (id) => {
      const userDoc = doc(db, "user", id);
      await deleteDoc(userDoc);
      getUsers();
  }
 

  const UpdateUser = async (id, age) => {
      const userDoc = doc(db, "user", id);
      const newFields = { age: age + 1 };
      await updateDoc(userDoc, newFields);
      getUsers();
  }

  useEffect(() => {
    getUsers();
  }, []);


  return (
    <View style={styles.container}>
      <Text>new branch - checking-version-2</Text>

    <TextInput placeholder="Name..." onChange={(e) => {setNewName(e.target.value)}} />
    <TextInput type="number" placeholder="Age..." onChange={(e) => {setNewAge(e.target.value)}} />
    <button onClick={createUser}>Add User</button>
    

      {users.map((user) => {
      return ( <div>
      <h1>Name: {user.name}</h1>
      <h1>Age: {user.age}</h1>
      <button onClick={() => {UpdateUser(user.id, user.age)}}>Update Age</button>
      <button onClick={()=> {deleteUser(user.id)}}>Delete</button>
      </div>
      )
      })}
      
    <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});