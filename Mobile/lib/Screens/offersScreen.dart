import 'package:flutter/material.dart';

import '../api.dart';
import '../Models/jobOffer.dart';
import '../Services/offersService.dart';
import 'offerFormScreen.dart';

class OffersScreen extends StatefulWidget {
  final Api api;
  const OffersScreen({super.key, required this.api});

  @override
  State<OffersScreen> createState() => _OffersScreenState();
}

class _OffersScreenState extends State<OffersScreen> {
  late final OffersService service = OffersService(widget.api);
  late Future<List<JobOffer>> offersFuture = service.getMine();

  void reload() => setState(() => offersFuture = service.getMine());

  Future<void> openForm([JobOffer? offer]) async {
    final saved = await Navigator.push<bool>(context, MaterialPageRoute(
      builder: (_) => OfferFormScreen(api: widget.api, offer: offer),
    ));
    if (saved == true && mounted) reload();
  }

  Future<void> changeStatus(JobOffer offer) async {
    final newStatus = offer.status == 'PUBLISHED' ? 'CLOSED' : 'PUBLISHED';
    try {
      await service.changeStatus(offer.id, newStatus);
      if (mounted) reload();
    } catch (e) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$e')));
    }
  }

  Future<void> deleteOffer(JobOffer offer) async {
    final confirm = await showDialog<bool>(context: context, builder: (dialog) => AlertDialog(
      title: const Text('Supprimer cette offre ?'),
      content: Text(offer.title),
      actions: [
        TextButton(onPressed: () => Navigator.pop(dialog, false), child: const Text('Annuler')),
        FilledButton(onPressed: () => Navigator.pop(dialog, true), child: const Text('Supprimer')),
      ],
    ));
    if (confirm != true) return;
    try {
      await service.delete(offer.id);
      if (mounted) reload();
    } catch (e) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$e')));
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('Mes offres')),
    floatingActionButton: FloatingActionButton.extended(
      onPressed: () => openForm(),
      icon: const Icon(Icons.add),
      label: const Text('Nouvelle offre'),
    ),
    body: FutureBuilder<List<JobOffer>>(
      future: offersFuture,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) return const Center(child: CircularProgressIndicator());
        if (snapshot.hasError) return Center(child: TextButton(onPressed: reload, child: Text('Erreur : ${snapshot.error} — Réessayer')));
        final offers = snapshot.data ?? [];
        if (offers.isEmpty) return const Center(child: Text('Vous n’avez pas encore d’offres.'));
        return RefreshIndicator(
          onRefresh: () async { reload(); await offersFuture; },
          child: ListView.builder(
            padding: const EdgeInsets.only(bottom: 88),
            itemCount: offers.length,
            itemBuilder: (context, index) {
              final offer = offers[index];
              return Card(
                margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                child: ListTile(
                  title: Text(offer.title),
                  subtitle: Text('${offer.companyName} • ${offer.contractType} • ${offer.status}'),
                  onTap: () => openForm(offer),
                  trailing: PopupMenuButton<String>(
                    onSelected: (action) {
                      if (action == 'edit') openForm(offer);
                      if (action == 'status') changeStatus(offer);
                      if (action == 'delete') deleteOffer(offer);
                    },
                    itemBuilder: (_) => [
                      const PopupMenuItem(value: 'edit', child: Text('Modifier')),
                      PopupMenuItem(value: 'status', child: Text(offer.status == 'PUBLISHED' ? 'Fermer' : 'Publier')),
                      const PopupMenuItem(value: 'delete', child: Text('Supprimer')),
                    ],
                  ),
                ),
              );
            },
          ),
        );
      },
    ),
  );
}
