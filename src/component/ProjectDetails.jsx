import { FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from '@react-navigation/native';
import { Linking, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProjectDetails({ project }) {
    const navigation = useNavigation();

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const openWebUrl = (url) => {
        if (url) {
            Linking.openURL(url);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.contentContainer} style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <FontAwesome5 name="arrow-left" size={18} color="white" />
                    </TouchableOpacity>

                    <View style={styles.headerCenter}>
                        <Text style={styles.projectName} numberOfLines={2}>{project.name}</Text>
                        {project.namespace && (
                            <Text style={styles.namespace}>{project.namespace.name}</Text>
                        )}
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.description}>
                        {project.description || 'Pas de description'}
                    </Text>
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <FontAwesome5 name="star" size={18} color="#FC6D26" />
                        <Text style={styles.statValue}>{project.star_count}</Text>
                        <Text style={styles.statLabel}>Stars</Text>
                    </View>

                    <View style={styles.statItem}>
                        <FontAwesome5 name="code-branch" size={18} color="#FC6D26" />
                        <Text style={styles.statValue}>{project.forks_count}</Text>
                        <Text style={styles.statLabel}>Forks</Text>
                    </View>

                    <View style={styles.statItem}>
                        <FontAwesome5 name="eye" size={18} color="#FC6D26" />
                        <Text style={styles.statValue}>{project.open_issues_count || 0}</Text>
                        <Text style={styles.statLabel}>Open Issues</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Repository</Text>

                    <View style={styles.infoItem}>
                        <FontAwesome5 name="code-branch" size={18} color="#666" style={styles.infoIcon} />
                        <Text style={styles.infoLabel}>Default Branch:</Text>
                        <Text style={styles.infoValue}>{project.default_branch}</Text>
                    </View>

                    <View style={styles.infoItem}>
                        <FontAwesome5 name="clock" size={18} color="#666" style={styles.infoIcon} />
                        <Text style={styles.infoLabel}>Created on</Text>
                        <Text style={styles.infoValue}>{formatDate(project.created_at)}</Text>
                    </View>

                    <View style={styles.infoItem}>
                        <FontAwesome5 name="calendar-alt" size={18} color="#666" style={styles.infoIcon} />
                        <Text style={styles.infoLabel}>Last Activity:</Text>
                        <Text style={styles.infoValue}>{formatDate(project.last_activity_at)}</Text>
                    </View>

                    <View style={styles.infoItem}>
                        <MaterialCommunityIcons name="file-code" size={18} color="#666" style={styles.infoIcon} />
                        <Text style={styles.infoLabel}>Visibility:</Text>
                        <Text style={styles.infoValue}>{project.visibility}</Text>
                    </View>

                    {project.archived && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Archived</Text>
                        </View>
                    )}
                </View>

                {project.topics && project.topics.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Topics</Text>
                        <View style={styles.topicsContainer}>
                            {project.topics.map((topic, index) => (
                                <View key={index} style={styles.topicBadge}>
                                    <Text style={styles.topicText}>{topic}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Links</Text>

                    <TouchableOpacity
                        style={styles.linkButton}
                        onPress={() => openWebUrl(project.web_url)}
                    >
                        <FontAwesome5 name="globe" size={18} color="#FFFFFF" />
                        <Text style={styles.linkButtonText}>Open in Browser</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Repository Status</Text>
                    <View style={styles.statusContainer}>
                        <View style={styles.statusItem}>
                            <View
                                style={[
                                    styles.statusIndicator,
                                    project.merge_requests_enabled ? styles.statusActive : styles.statusInactive,
                                ]}
                            >
                                {project.merge_requests_enabled ? (
                                    <FontAwesome5 name="check-circle" size={14} color="#FFFFFF" />
                                ) : (
                                    <FontAwesome5 name="exclamation-circle" size={14} color="#FFFFFF" />
                                )}
                            </View>
                            <Text style={styles.statusText}>Merge Requests</Text>
                        </View>

                        <View style={styles.statusItem}>
                            <View
                                style={[
                                    styles.statusIndicator,
                                    project.issues_enabled ? styles.statusActive : styles.statusInactive,
                                ]}
                            >
                                {project.issues_enabled ? (
                                    <FontAwesome5 name="check-circle" size={14} color="#FFFFFF" />
                                ) : (
                                    <FontAwesome5 name="exclamation-circle" size={14} color="#FFFFFF" />
                                )}
                            </View>
                            <Text style={styles.statusText}>Issues</Text>
                        </View>

                        <View style={styles.statusItem}>
                            <View
                                style={[
                                    styles.statusIndicator,
                                    project.wiki_enabled ? styles.statusActive : styles.statusInactive,
                                ]}
                            >
                                {project.wiki_enabled ? (
                                    <FontAwesome5 name="check-circle" size={14} color="#FFFFFF" />
                                ) : (
                                    <FontAwesome5 name="exclamation-circle" size={14} color="#FFFFFF" />
                                )}
                            </View>
                            <Text style={styles.statusText}>Wiki</Text>
                        </View>

                        <View style={styles.statusItem}>
                            <View
                                style={[
                                    styles.statusIndicator,
                                    project.snippets_enabled ? styles.statusActive : styles.statusInactive,
                                ]}
                            >
                                {project.snippets_enabled ? (
                                    <FontAwesome5 name="check-circle" size={14} color="#FFFFFF" />
                                ) : (
                                    <FontAwesome5 name="exclamation-circle" size={14} color="#FFFFFF" />
                                )}
                            </View>
                            <Text style={styles.statusText}>Snippets</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>

    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F6F7FB',
    },
    container: {
        backgroundColor: 'transparent',
    },
    contentContainer: {
        paddingBottom: 24,
    },
    header: {
        paddingVertical: 20,
        paddingHorizontal: 16,
        backgroundColor: '#501DAF',
        position: 'relative',
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
    },
    headerCenter: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 6,
    },
    projectName: {
        fontSize: 20,
        fontWeight: '700',
        color: 'white',
        marginBottom: 4,
        textAlign: 'center',
    },
    namespace: {
        fontSize: 13,
        color: '#E1E1FF',
        textAlign: 'center',
    },
    backButton: {
        position: 'absolute',
        left: 12,
        top: 18,
        padding: 8,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.12)',
        borderRadius: 20,
    },
    section: {
        backgroundColor: '#fff',
        marginBottom: 16,
        padding: 16,
        borderRadius: 10,
        marginHorizontal: 16,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111',
        marginBottom: 12,
    },
    description: {
        fontSize: 15,
        color: '#666',
        lineHeight: 22,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 16,
        marginBottom: 16,
    },
    statItem: {
        flex: 1,
        padding: 14,
        alignItems: 'center',
        borderRadius: 10,
        marginHorizontal: 6,
        backgroundColor: '#fff',
        shadowColor: "black",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    statValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    infoIcon: {
        marginRight: 8,
    },
    infoLabel: {
        fontSize: 14,
        color: '#666',
        width: 120,
    },
    infoValue: {
        fontSize: 14,
        color: '#333',
        flex: 1,
    },
    badge: {
        backgroundColor: '#ECEFF1',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginTop: 8,
    },
    badgeText: {
        fontSize: 12,
        color: '#546E7A',
        fontWeight: '600',
    },
    topicsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    topicBadge: {
        backgroundColor: '#F1EEFF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E6E0FF',
    },
    topicText: {
        fontSize: 12,
        color: '#5B2DFF',
    },
    linkButton: {
        backgroundColor: '#5B2DFF',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 10,
        marginBottom: 12,
    },
    linkButtonText: {
        color: 'white',
        fontSize: 15,
        fontWeight: '600',
        marginLeft: 8,
    },
    statusContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    statusItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '48%',
        marginBottom: 12,
    },
    statusIndicator: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    statusActive: {
        backgroundColor: '#4CAF50',
    },
    statusInactive: {
        backgroundColor: '#9E9E9E',
    },
    statusText: {
        fontSize: 14,
        color: '#333',
    },
});
