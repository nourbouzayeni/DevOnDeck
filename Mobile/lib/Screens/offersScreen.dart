import 'package:flutter/material.dart';

import '../api.dart';
import '../models/jobOffer.dart';
import '../services/offersService.dart';

class OffersScreen extends StatefulWidget {
  final Api api;

  const OffersScreen({super.key, required this.api});

  @override
  State<OffersScreen> createState() => _OffersScreenState();
}

class _OffersScreenState extends State<OffersScreen> {
  late final OffersService service;
  late Future<List<JobOffer>> offersFuture;

  @override
  void initState() {
    super.initState();
    service = OffersService(widget.api);
    offersFuture = service.getMine();
  }

  void reload() {
    setState(() {
      offersFuture = service.getMine();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Mes offres')),
      body: FutureBuilder<List<JobOffer>>(
        future: offersFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }

          if (snapshot.hasError) {
            return Center(
              child: Text('Erreur de chargement : ${snapshot.error}'),
            );
          }

          final offers = snapshot.data ?? [];

          if (offers.isEmpty) {
            return const Center(child: Text('Vous n’avez pas encore d’offres.'));
          }

          return RefreshIndicator(
            onRefresh: () async => reload(),
            child: ListView.builder(
              itemCount: offers.length,
              itemBuilder: (context, index) {
                final offer = offers[index];

                return Card(
                  child: ListTile(
                    title: Text(offer.title),
                    subtitle: Text(
                      '${offer.companyName} • ${offer.contractType} • ${offer.status}',
                    ),
                    trailing: IconButton(
                      tooltip: 'Supprimer',
                      icon: const Icon(Icons.delete_outline),
                      onPressed: () async {
                        await service.delete(offer.id);
                        if (mounted) reload();
                      },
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
}