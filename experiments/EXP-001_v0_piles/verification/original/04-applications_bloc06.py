
graphe = {
    "A": ["B", "C"], "B": ["A", "D", "E"], "C": ["A", "F"],
    "D": ["B"],      "E": ["B", "F"],      "F": ["C", "E"],
}
print(dfs_iter(graphe, "A"))   # ['A', 'B', 'D', 'E', 'F', 'C']
