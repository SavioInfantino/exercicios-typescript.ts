import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export interface Tarefa {
    id: number;
    titulo: string;
    concluida: boolean;
}

export interface ListaTarefasProps {
    tarefas: Tarefa[];
    onToggle: (id: number) => void;
}

export default function ListaTarefas({ tarefas, onToggle }: ListaTarefasProps) {
    const [filtro, setFiltro] = useState<"todas" | "pendentes" | "concluidas">("todas");

    const tarefasFiltradas = tarefas.filter(tarefa => {
        if (filtro === "pendentes") return !tarefa.concluida;
        if (filtro === "concluidas") return tarefa.concluida;
        return true;
    });

    return (
        <View style={styles.container}>
            <View style={styles.filtros}>
                <TouchableOpacity onPress={() => setFiltro("todas")}>
                    <Text style={[styles.filtroTexto, filtro === "todas" && styles.filtroAtivo]}>Todas</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setFiltro("pendentes")}>
                    <Text style={[styles.filtroTexto, filtro === "pendentes" && styles.filtroAtivo]}>Pendentes</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setFiltro("concluidas")}>
                    <Text style={[styles.filtroTexto, filtro === "concluidas" && styles.filtroAtivo]}>Concluídas</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.lista}>
                {tarefasFiltradas.length === 0 ? (
                    <Text style={styles.emptyText}>Nenhuma tarefa encontrada.</Text>
                ) : (
                    tarefasFiltradas.map(tarefa => (
                        <TouchableOpacity
                            key={tarefa.id}
                            style={styles.tarefaItem}
                            onPress={() => onToggle(tarefa.id)}
                        >
                            <Text style={[
                                styles.tarefaTitulo,
                                tarefa.concluida && styles.tarefaConcluida
                            ]}>
                                {tarefa.titulo}
                            </Text>
                            <Text>
                                {tarefa.concluida ? "✅" : "⏳"}
                            </Text>
                        </TouchableOpacity>
                    ))
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    filtros: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 16,
    },
    filtroTexto: {
        fontSize: 16,
        color: '#666',
    },
    filtroAtivo: {
        fontWeight: 'bold',
        color: '#007AFF',
    },
    lista: {
        marginTop: 8,
    },
    tarefaItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: '#f9f9f9',
        borderBottomWidth: 1,
        borderColor: '#eee',
        marginBottom: 8,
        borderRadius: 4,
    },
    tarefaTitulo: {
        fontSize: 16,
    },
    tarefaConcluida: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#999',
        fontStyle: 'italic',
    }
});
