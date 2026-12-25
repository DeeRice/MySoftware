using DawesRollViewerAPI.Model;
using DawesRollViewerAPI.ViewModel;

namespace DawesRollViewerAPI.Interface
{
    public interface IMapping
    {
        IndianViewModel MapEntityToViewModel(Indian indian);
        DawesRollIndianViewModel MapDawesRollEntityToDawesRollViewModel(DawesRollIndian indian);
        Indian MapViewModelToEntity(IndianViewModel indianViewModel);
        DawesRollIndian MapDawesRollViewModelToDawesRollEntity(DawesRollIndianViewModel indianViewModel);
    }
}
