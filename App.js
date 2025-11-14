import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
    greenBox: {
        width: 100,
        height: 100,
        marginTop: 30,
        backgroundColor: 'green',
        borderColor: 'black',
        borderWidth: 1,
    },
    boxText: {
        textAlign: 'center',
        color: 'white',
    },
    title: {
        fontWeight: 'bold',
    },
    Parent: {
        flexDirection: 'row',
        backgroundColor: '#F5fcff',
        borderColor: '#0099AA',
        borderWidth: 5,

    },
    Child: {
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
    },
    Parent2: {
        flex: 1,
        flexDirection: 'column',
        borderWidth: 2,
        borderColor: 'black',
    },
    Child2: {
        flex: 1,
        borderWidth: 2,
        borderColor: 'black',
        alignItems: 'center'
    },
    childOne: {
        maxWidth: 90,
        alignSelf: 'flex-start'
    },

    childThree: {
        maxHeight: 120,
        alignSelf: 'stretch'
    },
    Parent3: {
        flex: 1,
        flexDirection: 'column',
        borderWidth: 2,
        borderColor: 'black'
    },

    Child3: {
        flex: 1,
        borderWidth: 2,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center'
    },
    Parent4: {
        flexDirection: 'row',
        borderWidth: 2,
        borderColor: 'black',
    },

    Child4: {
        borderWidth: 2,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center'
    },
    Parent5: {
        flex: 1,
        flexDirection: 'column',
        borderWidth: 2,
        borderColor: 'black',
        //justifyContent: 'flex-start',
        //justifyContent: 'flex-end',
        //justifyContent: 'center',
        justifyContent: 'space-between',
    },

    Child5: {
        height: 50,
        borderWidth: 2,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center'
    },
    Parent6: {
        flex: 1,
        backgroundColor: 'whitesmoke',
        marginTop: 30,
        flexDirection: 'row',       // squares in a row
        justifyContent: 'center',   // center row horizontally
        alignItems: 'center',       // center row vertically
    },
    Child6: {
        width: 80,
        height: 80,
        justifyContent: 'center',   // center text in square
        alignItems: 'center',
        marginHorizontal: 15,       // spacing between squares
    },
});

const Exercise1 = () => {
    return (
        <View style={{ marginTop: 30 }}>
            <Text style={{ fontSize: 24 }}>RP Values</Text>
            <Text style={{ color: 'green' }}>Excellence</Text>
            <Text style={{ backgroundColor: 'yellow' }}>Customer-Centric</Text>
            <Text style={{ fontStyle: 'italic' }}>Integrity</Text>
            <Text style={{ textAlign: 'center' }}>Teamwork</Text>
            <Text style={{ backgroundColor: 'black', color: 'white' }}>Enterprising</Text>
        </View>
    );
};

const Exercise2 = () => {
    return (
        <View style={{ marginTop: 30 }}>
            <View style={styles.greenBox}>
                <Text style={[styles.boxText, styles.title]}>Who We Are</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={[styles.boxText, styles.title]}>Our People</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={[styles.boxText, styles.title]}>Our Campus</Text>
            </View>
        </View>
    );
};

const Exercise3a = () => {
    return (
        <View style={styles.Parent}>
            <View style={[styles.Child, { backgroundColor: 'powderblue' }]}>
                <Text>Child One</Text>
            </View>
            <View style={[styles.Child, { backgroundColor: 'skyblue' }]}>
                <Text>Child Two</Text>
            </View>
            <View style={[styles.Child, { backgroundColor: 'steelblue' }]}>
                <Text>Child Three</Text>
            </View>
        </View>
    );
};

const Exercise3b = () => {
    return (
        <View style={styles.Parent2}>
            <View style={[styles.Child2, { backgroundColor: 'powderblue' }]}>
                <Text>Child One</Text>
            </View>
            <View style={[styles.Child2, { backgroundColor: 'skyblue' }]}>
                <Text>Child Two</Text>
            </View>
            <View style={[styles.Child2, { backgroundColor: 'steelblue' }]}>
                <Text>Child Three</Text>
            </View>
        </View>
    );
};

const Exercise3c = () => {
    return (
        <View style={styles.Parent3}>
            <View style={[styles.Child3, styles.childOne, { backgroundColor: 'powderblue' }]}>
                <Text>Child One</Text>
            </View>

            <View style={[styles.Child3, { backgroundColor: 'skyblue' }]}>
                <Text>Child Two</Text>
            </View>

            <View style={[styles.Child3, styles.childThree, { backgroundColor: 'steelblue' }]}>
                <Text>Child Three</Text>
            </View>
        </View>
    );
};
const Exercise3d = () => {
    return (
        <View style={styles.Parent4}>
            <View style={[styles.Child4, { flex: 1, backgroundColor: 'powderblue' }]}>
                <Text>Child One</Text>
            </View>

            <View style={[styles.Child4, { flex: 2, backgroundColor: 'skyblue' }]}>
                <Text>Child Two</Text>
            </View>

            <View style={[styles.Child4, { flex: 3, backgroundColor: 'steelblue' }]}>
                <Text>Child Three</Text>
            </View>
        </View>
    );
};
const Exercise3e = () => {
    return (
        <View style={styles.Parent5}>
            <View style={[styles.Child5, { backgroundColor: 'powderblue' }]}>
                <Text>Child One</Text>
            </View>

            <View style={[styles.Child5, { backgroundColor: 'skyblue' }]}>
                <Text>Child Two</Text>
            </View>

            <View style={[styles.Child5, { backgroundColor: 'steelblue' }]}>
                <Text>Child Three</Text>
            </View>
        </View>
    );
};
const Exercise4 = () => {
    return (
        <View style={styles.Parent6}>
            <View style={[styles.Child6, { backgroundColor: 'skyblue' }]}>
                <Text>Square 1</Text>
            </View>

            <View style={[styles.Child6, { backgroundColor: 'mediumaquamarine' }]}>
                <Text>Square 2</Text>
            </View>

            <View style={[styles.Child6, { backgroundColor: 'crimson' }]}>
                <Text>Square 3</Text>
            </View>
        </View>
    );
};




export default Exercise3e;
