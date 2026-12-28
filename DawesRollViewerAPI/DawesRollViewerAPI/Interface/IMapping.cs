using DawesRollViewerAPI.Model;
using DawesRollViewerAPI.ViewModel;

namespace DawesRollViewerAPI.Interface
{
    public interface IMapping
    {
        public DawesRollIndianViewModel MapDawesRollEntityToDawesRollViewModel(DawesRollIndian indian);
        public DawesRollIndian MapDawesRollViewModelToDawesRollEntity(DawesRollIndianViewModel indianViewModel);
        public CatawbaRollIndianViewModel MapCatawbaRollEntityToCatawbaRollViewModel(CatawbaRollIndian indian);
        public CatawbaRollIndian MapCatawbaRollViewModelToCatawbaRollEntity(CatawbaRollIndianViewModel indianViewModel);
        public GuionMillerIndianViewModel MapGuionMillerRollEntityToGuionMillerRollViewModel(GuionMillerIndian indian);
        public GuionMillerIndian MapGuionMillerRollViewModelToGuionMillerRollEntity(GuionMillerIndianViewModel indianViewModel);
        public IndianViewModel MapEntityToViewModel(Indian indian);
        public Indian MapViewModelToEntity(IndianViewModel indianViewModel);
    }
}
