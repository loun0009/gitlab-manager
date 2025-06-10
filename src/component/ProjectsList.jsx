import React from 'react';
import { FlatList } from 'react-native';
import PropTypes from 'prop-types';
import ProjectItem from './ProjectItem';

export default function ProjectsList({ projects }) {
    return (
        <FlatList
            data={projects}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <ProjectItem project={item} />}
        />
    );
}

ProjectsList.propTypes = {
    projects: PropTypes.arrayOf(PropTypes.object).isRequired,
};
